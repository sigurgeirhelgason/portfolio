import shutil
from pathlib import Path

from django.conf import settings
from django.contrib import messages
from django.shortcuts import redirect
from django.test import Client, override_settings
from django.views.decorators.http import require_POST

DIST_DIR = Path(settings.BASE_DIR) / "dist"


def export_site(dist_dir: Path = DIST_DIR) -> Path:
    # Render first so a failure leaves the previous export untouched.
    # The test client sends Host: testserver, which ALLOWED_HOSTS would reject.
    with override_settings(ALLOWED_HOSTS=["*"]):
        response = Client().get("/")
    if response.status_code != 200:
        raise RuntimeError(f"Homepage returned HTTP {response.status_code}; export aborted.")

    if dist_dir.exists():
        shutil.rmtree(dist_dir)
    dist_dir.mkdir(parents=True)

    # Relative asset paths work both on a web server and when opening the
    # file directly (file://), since index.html sits at the dist root.
    html = response.content.replace(b'"/static/', b'"static/').replace(b'"/media/', b'"media/')
    (dist_dir / "index.html").write_bytes(html)

    for entry in settings.STATICFILES_DIRS:
        src = Path(entry)
        if src.is_dir():
            shutil.copytree(src, dist_dir / "static", dirs_exist_ok=True)

    media_root = Path(settings.MEDIA_ROOT)
    if media_root.is_dir():
        shutil.copytree(media_root, dist_dir / "media")

    # base.html links the favicons via {% static %}, but browsers also request /favicon.ico
    for name in ("favicon.ico", "favicon.svg"):
        favicon = dist_dir / "static" / name
        if favicon.exists():
            shutil.copy2(favicon, dist_dir / name)

    return dist_dir


@require_POST
def export_static_view(request):
    try:
        dist = export_site()
    except Exception as exc:
        messages.error(request, f"Static export failed: {exc}")
    else:
        messages.success(request, f"Static site exported to {dist}.")
    return redirect("admin:index")
