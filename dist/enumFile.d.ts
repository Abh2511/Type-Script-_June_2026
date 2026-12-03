declare enum PaymentStatus {
    pending = "PENDING",
    success = "SUCESS",
    failed = "FAILED"
}
declare function checkPayment(status: PaymentStatus): void;
