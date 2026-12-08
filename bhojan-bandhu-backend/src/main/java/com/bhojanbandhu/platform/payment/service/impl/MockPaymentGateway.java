package com.bhojanbandhu.platform.payment.service.impl;

import com.bhojanbandhu.platform.payment.enums.PaymentMethod;
import com.bhojanbandhu.platform.payment.enums.PaymentStatus;
import com.bhojanbandhu.platform.payment.service.PaymentGateway;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.UUID;

/**
 * Mock payment gateway for local demonstration.
 * Never stores card details; replace with a real gateway adapter in production.
 */
@Slf4j
@Service
public class MockPaymentGateway implements PaymentGateway {

    @Override
    public PaymentResult processPayment(BigDecimal amount, PaymentMethod method, String referenceContext) {
        String txnRef = "MOCK-TXN-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        if (method == PaymentMethod.CASH_ON_DELIVERY) {
            log.info("Mock COD payment initialized context={} ref={} amount={}", referenceContext, txnRef, amount);
            return new PaymentResult(PaymentStatus.PENDING, txnRef);
        }
        log.info("Mock online payment captured context={} method={} ref={} amount={}",
                referenceContext, method, txnRef, amount);
        return new PaymentResult(PaymentStatus.PAID, txnRef);
    }

    @Override
    public PaymentStatus refundPayment(String paymentReference, BigDecimal amount) {
        log.info("Mock payment refunded ref={} amount={}", paymentReference, amount);
        return PaymentStatus.REFUNDED;
    }
}
