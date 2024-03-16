FROM python:3.11-slim-buster

RUN apt-get update
RUN apt-get install -y --no-install-recommends nano \
    python3-pip python3-dev default-libmysqlclient-dev\
    gcc libssl-dev g++ build-essential libffi-dev netcat-openbsd

WORKDIR /usr/src/app

RUN pip3 install --upgrade pip

RUN pip3 install --upgrade setuptools

COPY requirements.txt requirements.txt

RUN pip3 install -r requirements.txt

COPY . .

CMD [ "/usr/src/app/run.sh" ]