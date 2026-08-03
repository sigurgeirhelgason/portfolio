# Use cmd on Windows, sh elsewhere
set windows-shell := ["cmd", "/c"]

# Aliases
alias v := venv
alias i := install
alias m := migrate
alias mm := make-migrations
alias r := run
alias s := superuser
alias f := freeze
alias cs := collectstatic
alias e := export

# Use venv Python/pip directly so recipes work without manual activation
python := if os() == "windows" { ".venv\\Scripts\\python" } else { ".venv/bin/python" }
pip    := if os() == "windows" { ".venv\\Scripts\\pip" } else { ".venv/bin/pip" }

# Display available recipes
default:
    @just --list

# Full first-time setup: create venv, upgrade pip, install deps, migrate
setup: venv upgrade-pip install migrate
    @echo "Setup complete. Run 'just run' to start the server."

# Create virtual environment
venv:
    python -m venv --prompt portfolio-django .venv

# Upgrade pip inside venv
upgrade-pip:
    {{ python }} -m pip install --upgrade pip

# Install dependencies from requirements.txt
install:
    {{ pip }} install -r requirements.txt

# Freeze installed packages to requirements.txt
freeze:
    {{ pip }} freeze > requirements.txt

# Run database migrations
migrate:
    {{ python }} manage.py migrate

# Create new migrations from model changes
make-migrations:
    {{ python }} manage.py makemigrations

# Create a Django superuser
superuser:
    {{ python }} manage.py createsuperuser

# Start the development server
run:
    {{ python }} manage.py runserver

# Collect static files
collectstatic:
    {{ python }} manage.py collectstatic --noinput

# Run tests
test:
    {{ python }} manage.py test

# Open the Django shell
shell:
    {{ python }} manage.py shell

# Export the homepage as a static site into dist/
export:
    {{ python }} manage.py export_static

# Serve the exported site locally for inspection
serve-dist:
    {{ python }} -m http.server 8000 -d dist
