package com.caregiver.invoices.entity;

import com.caregiver.common.BaseEntity;
import com.caregiver.common.enums.PaymentStatus;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "invoices", uniqueConstraints = {
    @UniqueConstraint(columnNames = "invoice_number")
})
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Invoice extends BaseEntity {
    
    @Column(nullable = false, unique = true, name = "invoice_number")
    private String invoiceNumber;
    
    @Column(name = "care_request_id")
    private Long careRequestId;
    
    @Column(name = "assignment_id")
    private Long assignmentId;
    
    @Column(nullable = false, name = "customer_id")
    private Long customerId;
    
    @Column(nullable = false, name = "issue_date")
    private LocalDate issueDate;
    
    @Column(nullable = false, name = "total_amount", precision = 10, scale = 2)
    private BigDecimal totalAmount;
    
    @Column(nullable = false, name = "tax_amount", precision = 10, scale = 2)
    @Builder.Default
    private BigDecimal taxAmount = BigDecimal.ZERO;
    
    @Column(nullable = false, name = "discount_amount", precision = 10, scale = 2)
    @Builder.Default
    private BigDecimal discountAmount = BigDecimal.ZERO;
    
    @Column(nullable = false, name = "net_amount", precision = 10, scale = 2)
    private BigDecimal netAmount;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, name = "payment_status")
    @Builder.Default
    private PaymentStatus paymentStatus = PaymentStatus.UNPAID;
    
    @Column(name = "payment_date")
    private LocalDate paymentDate;
}









