CREATE DATABASE IF NOT EXISTS cineapp;
USE cineapp;
CREATE TABLE IF NOT EXISTS `Genre` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(191) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE IF NOT EXISTS `Movie` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `title` VARCHAR(191) NOT NULL,
    `director` VARCHAR(191) NOT NULL,
    `year` INT NOT NULL,
    `duration` INT NOT NULL,
    `synopsis` TEXT NOT NULL,
    `genreId` INT NOT NULL,
    `createdAt` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
    FOREIGN KEY (`genreId`) REFERENCES `Genre`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
INSERT INTO `Genre` (`id`, `name`) VALUES 
(1, 'Acción'),
(2, 'Drama'),
(3, 'Comedia'),
(4, 'Terror'),
(5, 'Ciencia Ficción')
ON DUPLICATE KEY UPDATE `name`=`name`;