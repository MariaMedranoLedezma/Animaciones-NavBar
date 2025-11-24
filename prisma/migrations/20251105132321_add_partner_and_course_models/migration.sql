/*
  Warnings:

  - The values [ADMIN,MENTOR] on the enum `user_role` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterTable
ALTER TABLE `user` ADD COLUMN `linkedIn` TEXT NULL,
    ADD COLUMN `status` ENUM('ACTIVE', 'INACTIVE', 'SUSPENDED', 'BANNED') NOT NULL DEFAULT 'ACTIVE',
    ADD COLUMN `workStatus` ENUM('full', 'part', 'freelance', 'unemployed') NULL,
    MODIFY `role` ENUM('USER', 'PLATFORM_ADMIN') NOT NULL DEFAULT 'USER';

-- CreateTable
CREATE TABLE `partner` (
    `id` VARCHAR(191) NOT NULL,
    `name` TEXT NOT NULL,
    `description` TEXT NULL,
    `logo` TEXT NULL,
    `website` TEXT NULL,
    `contactEmail` TEXT NULL,
    `adminLimit` INTEGER NOT NULL DEFAULT 1,
    `status` ENUM('ACTIVE', 'ARCHIVED', 'SUSPENDED') NOT NULL DEFAULT 'ACTIVE',
    `adminLimitUpdatedBy` VARCHAR(191) NULL,
    `adminLimitUpdatedAt` DATETIME(3) NULL,
    `previousAdminLimit` INTEGER NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,
    `ownerId` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `partner_ownerId_key`(`ownerId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `partner_admin` (
    `id` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `partnerId` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `partner_admin_userId_partnerId_key`(`userId`, `partnerId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `partner_student` (
    `id` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `partnerId` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `partner_student_userId_partnerId_key`(`userId`, `partnerId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `course` (
    `id` VARCHAR(191) NOT NULL,
    `moodleCourseId` INTEGER NOT NULL,
    `courseType` ENUM('PUBLIC', 'PARTNER', 'RENTED') NOT NULL DEFAULT 'PUBLIC',
    `image` TEXT NULL,
    `startDate` DATETIME(3) NULL,
    `endDate` DATETIME(3) NULL,
    `partnerId` VARCHAR(191) NULL,
    `originalCourseId` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `course_moodleCourseId_key`(`moodleCourseId`),
    INDEX `course_partnerId_idx`(`partnerId`),
    INDEX `course_courseType_idx`(`courseType`),
    INDEX `course_originalCourseId_idx`(`originalCourseId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `enrollment` (
    `id` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `courseId` VARCHAR(191) NOT NULL,
    `status` ENUM('ENROLLED', 'COMPLETED', 'DROPPED_OUT', 'SUSPENDED') NOT NULL DEFAULT 'ENROLLED',
    `progressPercentage` INTEGER NOT NULL DEFAULT 0,
    `startedAt` DATETIME(3) NULL,
    `completedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `enrollment_courseId_idx`(`courseId`),
    INDEX `enrollment_userId_idx`(`userId`),
    INDEX `enrollment_status_idx`(`status`),
    UNIQUE INDEX `enrollment_userId_courseId_key`(`userId`, `courseId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `course_mentor` (
    `id` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `courseId` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `course_mentor_courseId_idx`(`courseId`),
    INDEX `course_mentor_userId_idx`(`userId`),
    UNIQUE INDEX `course_mentor_userId_courseId_key`(`userId`, `courseId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `course_mentor_requirement` (
    `id` VARCHAR(191) NOT NULL,
    `courseId` VARCHAR(191) NOT NULL,
    `requiredCourseId` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `course_mentor_requirement_courseId_requiredCourseId_key`(`courseId`, `requiredCourseId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `partner` ADD CONSTRAINT `partner_ownerId_fkey` FOREIGN KEY (`ownerId`) REFERENCES `user`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `partner_admin` ADD CONSTRAINT `partner_admin_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `partner_admin` ADD CONSTRAINT `partner_admin_partnerId_fkey` FOREIGN KEY (`partnerId`) REFERENCES `partner`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `partner_student` ADD CONSTRAINT `partner_student_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `partner_student` ADD CONSTRAINT `partner_student_partnerId_fkey` FOREIGN KEY (`partnerId`) REFERENCES `partner`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `course` ADD CONSTRAINT `course_partnerId_fkey` FOREIGN KEY (`partnerId`) REFERENCES `partner`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `course` ADD CONSTRAINT `course_originalCourseId_fkey` FOREIGN KEY (`originalCourseId`) REFERENCES `course`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `enrollment` ADD CONSTRAINT `enrollment_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `enrollment` ADD CONSTRAINT `enrollment_courseId_fkey` FOREIGN KEY (`courseId`) REFERENCES `course`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `course_mentor` ADD CONSTRAINT `course_mentor_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `course_mentor` ADD CONSTRAINT `course_mentor_courseId_fkey` FOREIGN KEY (`courseId`) REFERENCES `course`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `course_mentor_requirement` ADD CONSTRAINT `course_mentor_requirement_courseId_fkey` FOREIGN KEY (`courseId`) REFERENCES `course`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `course_mentor_requirement` ADD CONSTRAINT `course_mentor_requirement_requiredCourseId_fkey` FOREIGN KEY (`requiredCourseId`) REFERENCES `course`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
