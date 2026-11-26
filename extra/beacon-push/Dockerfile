FROM node:22-bookworm-slim AS build
RUN useradd --create-home beacon
USER beacon
WORKDIR /home/beacon
ARG TARGETPLATFORM
COPY --chown=beacon:beacon ./build/ ./build/
COPY --chown=beacon:beacon build.js build.js
RUN node build.js $TARGETPLATFORM

FROM debian:bookworm-slim AS release
RUN useradd --create-home beacon
USER beacon
WORKDIR /home/beacon
COPY --from=build /home/beacon/beacon-push ./beacon-push

ENTRYPOINT ["/home/beacon/beacon-push"]

