package com.bhojanbandhu.platform.subscription.mapper;

import com.bhojanbandhu.platform.subscription.dto.response.SubscriptionPauseResponse;
import com.bhojanbandhu.platform.subscription.dto.response.SubscriptionResponse;
import com.bhojanbandhu.platform.subscription.entity.Subscription;
import com.bhojanbandhu.platform.subscription.entity.SubscriptionPause;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class SubscriptionMapper {

    public SubscriptionResponse toResponse(Subscription sub, List<SubscriptionPause> pauses) {
        SubscriptionResponse response = new SubscriptionResponse();
        response.setId(sub.getId());
        response.setCustomerId(sub.getCustomer().getId());
        response.setCustomerName(sub.getCustomer().getFirstName() + " " + sub.getCustomer().getLastName());
        response.setProviderId(sub.getProvider().getId());
        response.setKitchenName(sub.getProvider().getKitchenName());
        response.setPlanId(sub.getPlan().getId());
        response.setPlanName(sub.getPlanNameSnapshot());
        response.setPlanPrice(sub.getPlanPriceSnapshot());
        response.setMealType(sub.getMealTypeSnapshot());
        response.setDurationDays(sub.getDurationDaysSnapshot());
        response.setMealsPerDay(sub.getMealsPerDaySnapshot());
        response.setStartDate(sub.getStartDate());
        response.setEndDate(sub.getEndDate());
        response.setDeliveryAddress(sub.getDeliveryAddress());
        response.setDietaryNotes(sub.getDietaryNotes());
        response.setStatus(sub.getStatus());
        response.setPaymentStatus(sub.getPaymentStatus());
        response.setPaymentMethod(sub.getPaymentMethod());
        response.setPaymentReference(sub.getPaymentReference());
        response.setTotalMealDays(sub.getTotalMealDays());
        response.setPausedDays(sub.getPausedDays());
        response.setRemainingMealDays(sub.getRemainingMealDays());
        response.setPauses(pauses.stream().map(this::toPauseResponse).toList());
        response.setCreatedAt(sub.getCreatedAt());
        response.setUpdatedAt(sub.getUpdatedAt());
        return response;
    }

    public SubscriptionPauseResponse toPauseResponse(SubscriptionPause pause) {
        return new SubscriptionPauseResponse(
                pause.getId(),
                pause.getPauseDate(),
                pause.getResumeDate(),
                pause.getMealSession(),
                pause.getReason(),
                pause.getActive(),
                pause.getCreatedAt()
        );
    }
}
