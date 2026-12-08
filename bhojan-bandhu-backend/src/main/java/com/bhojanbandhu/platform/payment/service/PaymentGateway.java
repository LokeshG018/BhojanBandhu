package com.bhojanbandhu.platform.payment.service;

import com.bhojanbandhu.platform.payment.enums.PaymentMethod;
import com.bhojanbandhu.platform.payment.enums.PaymentStatus;

import java.math.BigDecimal;

public interface PaymentGateway {

    PaymentResult processPayment(BigDecimal amount, PaymentMethod method, String referenceContext);

    PaymentStatus refundPayment(String paymentReference, BigDecimal amount);

    record PaymentResult(PaymentStatus status, String transactionReference) {
    }
}
