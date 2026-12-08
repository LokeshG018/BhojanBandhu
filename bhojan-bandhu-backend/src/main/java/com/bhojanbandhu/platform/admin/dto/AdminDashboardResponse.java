package com.bhojanbandhu.platform.admin.dto;

import lombok.Builder;
import lombok.Getter;

import java.math.BigDecimal;

@Getter
@Builder
public class AdminDashboardResponse {

    private long totalUsers;
    private long totalCustomers;
    private long totalVendors;
    private long totalProviders;
    private long pendingProviders;
    private long approvedProviders;
    private long totalOrders;
    private long todaysOrders;
    private long activeSubscriptions;
    private BigDecimal totalRevenue;
}
