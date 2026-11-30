INSERT IGNORE INTO users (id, username)
VALUES (1, 'Demo User');

INSERT IGNORE INTO workout_histories (user_id)
VALUES (1);