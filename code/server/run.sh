#!/bin/bash

until nc -z tvk-postgres 5432; do
    echo "Waiting for MySQL to start..."
    sleep 1
done
echo "MySQL started"
python manage.py migrate
python manage.py collectstatic --noinput
# python manage.py runserver 0.0.0.0:8000 --noreload
gunicorn -w 4 --reload slaving_BMS_server.wsgi -b 0.0.0.0:8000