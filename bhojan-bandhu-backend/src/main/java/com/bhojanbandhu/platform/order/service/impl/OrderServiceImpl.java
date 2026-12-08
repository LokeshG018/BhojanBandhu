package com.bhojanbandhu.platform.order.service.impl;

import com.bhojanbandhu.platform.authentication.entity.User;
import com.bhojanbandhu.platform.authentication.repository.UserRepository;
import com.bhojanbandhu.platform.exception.BadRequestException;
import com.bhojanbandhu.platform.exception.ResourceNotFoundException;
import com.bhojanbandhu.platform.meal.entity.Meal;
import com.bhojanbandhu.platform.meal.enums.MealType;
import com.bhojanbandhu.platform.meal.repository.MealRepository;
import com.bhojanbandhu.platform.notification.service.NotificationService;
import com.bhojanbandhu.platform.order.dto.request.CreateOrderRequest;
import com.bhojanbandhu.platform.order.dto.response.OrderResponse;
import com.bhojanbandhu.platform.order.entity.Order;
import com.bhojanbandhu.platform.order.enums.MealSession;
import com.bhojanbandhu.platform.order.enums.OrderStatus;
import com.bhojanbandhu.platform.order.mapper.OrderMapper;
import com.bhojanbandhu.platform.order.repository.OrderRepository;
import com.bhojanbandhu.platform.order.service.OrderService;
import com.bhojanbandhu.platform.payment.enums.PaymentMethod;
import com.bhojanbandhu.platform.payment.enums.PaymentStatus;
import com.bhojanbandhu.platform.payment.service.PaymentGateway;
import com.bhojanbandhu.platform.provider.entity.Provider;
import com.bhojanbandhu.platform.provider.enums.ApprovalStatus;
import com.bhojanbandhu.platform.provider.repository.ProviderRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {

    private static final ZoneId BUSINESS_ZONE = ZoneId.of("Asia/Kolkata");

    private static final Map<OrderStatus, Set<OrderStatus>> ALLOWED_TRANSITIONS = Map.of(
            OrderStatus.PENDING, Set.of(OrderStatus.CONFIRMED, OrderStatus.CANCELLED),
            OrderStatus.CONFIRMED, Set.of(OrderStatus.PREPARING, OrderStatus.CANCELLED),
            OrderStatus.PREPARING, Set.of(OrderStatus.OUT_FOR_DELIVERY),
            OrderStatus.OUT_FOR_DELIVERY, Set.of(OrderStatus.DELIVERED),
            OrderStatus.DELIVERED, Set.of(),
            OrderStatus.CANCELLED, Set.of()
    );

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final MealRepository mealRepository;
    private final ProviderRepository providerRepository;
    private final PaymentGateway paymentGateway;
    private final NotificationService notificationService;
    private final OrderMapper orderMapper;

    @Override
    @Transactional
    public OrderResponse createOrder(String customerEmail, CreateOrderRequest request) {
        User customer = userRepository.findByEmail(customerEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found."));

        Meal meal = mealRepository.findByIdWithProvider(request.getMealId())
                .orElseThrow(() -> new ResourceNotFoundException("Meal not found."));

        Provider provider = meal.getProvider();
        if (provider.getApprovalStatus() != ApprovalStatus.APPROVED || !Boolean.TRUE.equals(provider.getActive())) {
            throw new BadRequestException("This kitchen is currently not accepting orders.");
        }

        if (!Boolean.TRUE.equals(meal.getIsAvailable())) {
            throw new BadRequestException("Selected meal is currently unavailable.");
        }

        if (!isSessionCompatible(meal.getMealType(), request.getMealSession())) {
            throw new BadRequestException("Selected meal is not available for " + request.getMealSession() + ".");
        }

        LocalDate today = LocalDate.now(BUSINESS_ZONE);
        if (request.getOrderDate().isBefore(today)) {
            throw new BadRequestException("Order date cannot be in the past.");
        }

        BigDecimal unitPrice = meal.getPrice();
        BigDecimal totalAmount = unitPrice.multiply(BigDecimal.valueOf(request.getQuantity()));
        PaymentMethod paymentMethod = request.getPaymentMethod() != null
                ? request.getPaymentMethod()
                : PaymentMethod.UPI;

        String orderNumber = "BB-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        PaymentGateway.PaymentResult paymentResult = paymentGateway.processPayment(totalAmount, paymentMethod, orderNumber);

        Order order = new Order();
        order.setOrderNumber(orderNumber);
        order.setCustomer(customer);
        order.setProvider(provider);
        order.setMeal(meal);
        order.setMealNameSnapshot(meal.getName());
        order.setUnitPriceSnapshot(unitPrice);
        order.setQuantity(request.getQuantity());
        order.setTotalAmount(totalAmount);
        order.setOrderDate(request.getOrderDate());
        order.setMealSession(request.getMealSession());
        order.setDeliveryAddress(request.getDeliveryAddress().trim());
        order.setSpecialInstructions(
                request.getSpecialInstructions() != null ? request.getSpecialInstructions().trim() : null);
        order.setOrderStatus(OrderStatus.PENDING);
        order.setPaymentMethod(paymentMethod);
        order.setPaymentStatus(paymentResult.status());
        order.setPaymentReference(paymentResult.transactionReference());

        order = orderRepository.save(order);
        notificationService.notifyUser(
                customer,
                "Order Placed",
                "Your order " + order.getOrderNumber() + " for " + meal.getName() + " has been placed.",
                "ORDER");
        log.info("Created order {} customer={} provider={} total={}",
                order.getOrderNumber(), customer.getId(), provider.getId(), totalAmount);

        return orderMapper.toResponse(order);
    }

    @Override
    @Transactional(readOnly = true)
    public OrderResponse getOrderById(UUID orderId, String requesterEmail, boolean isAdmin) {
        Order order = orderRepository.findByIdWithDetails(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found."));

        boolean isCustomer = order.getCustomer().getEmail().equalsIgnoreCase(requesterEmail);
        boolean isProviderOwner = order.getProvider().getOwner().getEmail().equalsIgnoreCase(requesterEmail);

        if (!isCustomer && !isProviderOwner && !isAdmin) {
            throw new AccessDeniedException("You do not have permission to view this order.");
        }

        return orderMapper.toResponse(order);
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponse> getCustomerOrders(UUID customerId, String requesterEmail, boolean isAdmin) {
        User requester = userRepository.findByEmail(requesterEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found."));

        if (!isAdmin && !requester.getId().equals(customerId)) {
            throw new AccessDeniedException("You can only view your own orders.");
        }

        return orderRepository.findByCustomerIdWithDetails(customerId).stream()
                .map(orderMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponse> getProviderOrders(
            UUID providerId,
            LocalDate orderDate,
            String requesterEmail,
            boolean isAdmin) {

        Provider provider = providerRepository.findByIdWithOwner(providerId)
                .orElseThrow(() -> new ResourceNotFoundException("Provider not found."));

        if (!isAdmin && !provider.getOwner().getEmail().equalsIgnoreCase(requesterEmail)) {
            throw new AccessDeniedException("You can only view orders for your own kitchen.");
        }

        return orderRepository.findByProviderIdWithDetails(providerId, orderDate).stream()
                .map(orderMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional
    public OrderResponse updateOrderStatus(
            UUID orderId,
            String requesterEmail,
            boolean isAdmin,
            OrderStatus newStatus) {

        Order order = orderRepository.findByIdWithDetails(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found."));

        boolean isCustomer = order.getCustomer().getEmail().equalsIgnoreCase(requesterEmail);
        boolean isProviderOwner = order.getProvider().getOwner().getEmail().equalsIgnoreCase(requesterEmail);

        if (!isAdmin && !isProviderOwner && !isCustomer) {
            throw new AccessDeniedException("You do not have permission to update this order.");
        }

        if (isCustomer && !isProviderOwner && !isAdmin) {
            if (newStatus != OrderStatus.CANCELLED) {
                throw new AccessDeniedException("Customers can only cancel eligible orders.");
            }
        }

        OrderStatus currentStatus = order.getOrderStatus();
        Set<OrderStatus> allowedNext = ALLOWED_TRANSITIONS.getOrDefault(currentStatus, Set.of());
        if (!allowedNext.contains(newStatus)) {
            throw new BadRequestException(
                    "Invalid order status transition from " + currentStatus + " to " + newStatus + ".");
        }

        order.setOrderStatus(newStatus);
        if (newStatus == OrderStatus.CANCELLED && order.getPaymentStatus() == PaymentStatus.PAID) {
            PaymentStatus refunded = paymentGateway.refundPayment(order.getPaymentReference(), order.getTotalAmount());
            order.setPaymentStatus(refunded);
        }

        order = orderRepository.save(order);
        notificationService.notifyUser(
                order.getCustomer(),
                "Order Status Updated",
                "Your order " + order.getOrderNumber() + " is now " + newStatus + ".",
                "ORDER");
        log.info("Order {} status updated {} -> {} by {}",
                order.getOrderNumber(), currentStatus, newStatus, requesterEmail);

        return orderMapper.toResponse(order);
    }

    private boolean isSessionCompatible(MealType mealType, MealSession session) {
        if (mealType == MealType.BOTH) {
            return true;
        }
        return (mealType == MealType.LUNCH && session == MealSession.LUNCH)
                || (mealType == MealType.DINNER && session == MealSession.DINNER);
    }
}
