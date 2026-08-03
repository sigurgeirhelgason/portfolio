from django.contrib import admin
from django.urls import path, include
from . import views
from .export import export_static_view
from django.contrib.staticfiles.urls import staticfiles_urlpatterns
from django.conf.urls.static import static
from django.conf import settings

admin.site.index_template = "admin/portfolio_index.html"

urlpatterns = [
    path('admin/export-static/', admin.site.admin_view(export_static_view), name='export_static'),
    path('admin/', admin.site.urls),
    path('', views.homepage),

]

urlpatterns += staticfiles_urlpatterns()

urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)