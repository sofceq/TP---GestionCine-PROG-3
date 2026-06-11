-- CreateTable: User
CREATE TABLE `User` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `email` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `User_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Insertar usuario demo ANTES de crear la foreign key
INSERT INTO `User` (`id`, `email`, `password`, `name`, `createdAt`)
VALUES (1, 'demo@cineapp.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Usuario Demo', NOW());

-- Agregar userId con DEFAULT 1 para filas existentes
ALTER TABLE `Movie` ADD COLUMN `userId` INTEGER NOT NULL DEFAULT 1;

-- Crear foreign key
ALTER TABLE `Movie` ADD CONSTRAINT `Movie_userId_fkey`
    FOREIGN KEY (`userId`) REFERENCES `User`(`id`)
    ON DELETE RESTRICT ON UPDATE CASCADE;

-- Quitar el default
ALTER TABLE `Movie` ALTER COLUMN `userId` DROP DEFAULT;