
package com.smartfinancial.repository;

import com.smartfinancial.entity.Reminder;
import com.smartfinancial.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReminderRepository extends JpaRepository<Reminder, Long> {

    List<Reminder> findByUser(User user);

    long countByUser(User user);

}