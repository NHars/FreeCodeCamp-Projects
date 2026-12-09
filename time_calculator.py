def add_time(start, duration, start_day=None):
    days_of_week = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    start_hour = int(start.split(":")[0])
    start_minute = int(start.split(":")[1][:2])
    period = start.split(":")[1][3:]
    if period == 'PM' and start_hour != 12:
        start_hour += 12
    if period == 'AM' and start_hour == 12:
        start_hour = 0
    
    duration_hours = int(duration.split(":")[0])    
    duration_minutes = int(duration.split(':')[1])
    
    new_minute = start_minute + duration_minutes
    new_hour = start_hour + duration_hours
    
    if new_minute >= 60:
        new_hour += new_minute // 60
        new_minute = new_minute % 60
    
    total_hours = new_hour
    days_later = total_hours // 24
    new_hour = total_hours % 24
    
    if duration_hours == 24 and duration_minutes == 0:
        days_later = 1
    if new_hour == 0:
        final_hour = 12
        final_period = 'AM'
    elif new_hour < 12:
        final_hour = new_hour
        final_period = 'AM'
    elif new_hour == 12:
        final_hour = 12
        final_period = 'PM'
    else:
        final_hour = new_hour - 12
        final_period = 'PM'
    
    if start_day:
        start_day = start_day.strip().capitalize()
        if start_day not in days_of_week:
            raise ValueError("Invalid day of the week provided.")
        day_index = days_of_week.index(start_day)
        new_day = days_of_week[(day_index + days_later) % 7]
        day_output = f', {new_day}'
    else:
        day_output = ''

    result_time = f"{final_hour}:{new_minute:02d} {final_period}"
    result_time += day_output

    if days_later == 1:
        result_time += f" (next day)"
    elif days_later > 1:
        result_time += f" ({days_later} days later)"
    
    return result_time

print(add_time('3:30 PM', '2:12'))
print(add_time('11:59 PM', '24:05', 'Wednesday'))