FROM grafana/k6:latest

WORKDIR /app

COPY . /app

CMD ["k6"]