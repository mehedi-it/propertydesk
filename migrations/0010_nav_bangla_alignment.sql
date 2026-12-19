-- Migration 0010: Align Bangla category names to natural Bangladeshi Bangla spelling
UPDATE `categories` SET `name_bn` = 'বিল্ডিং' WHERE `id` = 'building';
UPDATE `categories` SET `name_bn` = 'ডেভেলপমেন্ট প্রোজেক্ট' WHERE `id` = 'development-project';
