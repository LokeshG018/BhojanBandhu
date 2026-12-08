package com.bhojanbandhu.platform.authentication.repository;

import com.bhojanbandhu.platform.authentication.entity.User;
import com.bhojanbandhu.platform.authentication.enums.RoleName;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;
import java.util.UUID;

public interface UserRepository extends JpaRepository<User, UUID> {

    @Query("""
        SELECT u
        FROM User u
        JOIN FETCH u.role
        WHERE u.email = :email
    """)
    Optional<User> findByEmail(@Param("email") String email);

    @Query("""
        SELECT u
        FROM User u
        JOIN FETCH u.role
        WHERE u.id = :id
    """)
    Optional<User> findByIdWithRole(@Param("id") UUID id);

    @Query(
        value = """
            SELECT u
            FROM User u
            JOIN FETCH u.role r
            WHERE (:role IS NULL OR r.name = :role)
              AND (:enabled IS NULL OR u.enabled = :enabled)
        """,
        countQuery = """
            SELECT COUNT(u)
            FROM User u
            JOIN u.role r
            WHERE (:role IS NULL OR r.name = :role)
              AND (:enabled IS NULL OR u.enabled = :enabled)
        """
    )
    Page<User> findAllForAdmin(
            @Param("role") RoleName role,
            @Param("enabled") Boolean enabled,
            Pageable pageable);

    long countByRoleName(RoleName roleName);

    boolean existsByEmail(String email);

    boolean existsByPhone(String phone);
}
