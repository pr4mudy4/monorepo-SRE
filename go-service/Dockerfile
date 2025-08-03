# Use the official Golang image as the builder
FROM golang:1.21 AS builder

# Set the working directory inside the container
WORKDIR /app

# Copy go files
COPY . .

# Build the Go application
RUN go build -o go-service main.go

# Use a minimal base image for the final container
FROM gcr.io/distroless/static:nonroot

# Set the working directory in the final image
WORKDIR /

# Copy the binary from the builder stage
COPY --from=builder /app/go-service /go-service

# Use non-root user
USER nonroot:nonroot

# Command to run
ENTRYPOINT ["/go-service"]

