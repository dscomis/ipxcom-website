CREATE TABLE `africa_chat_messages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`leadId` int NOT NULL,
	`role` enum('user','assistant','system') NOT NULL,
	`content` text NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `africa_chat_messages_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `africa_escalations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`leadId` int NOT NULL,
	`channel` enum('whatsapp','sms','teams','email') NOT NULL,
	`recipient` varchar(256) NOT NULL,
	`message` text NOT NULL,
	`status` enum('sent','failed','pending') NOT NULL DEFAULT 'pending',
	`sentAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `africa_escalations_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `africa_leads` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(256),
	`email` varchar(320),
	`phone` varchar(64),
	`organization` varchar(256),
	`country` varchar(128),
	`title` varchar(256),
	`industry` enum('government','defense','oil_gas','telecom','mining','maritime','emergency_services','enterprise','other'),
	`projectType` varchar(256),
	`budget` enum('under_100k','100k_500k','500k_2m','2m_10m','over_10m','unknown'),
	`timeline` enum('immediate','1_3_months','3_6_months','6_12_months','over_12_months','unknown'),
	`decisionMaker` enum('yes','no','unknown'),
	`projectDescription` text,
	`qualificationScore` float DEFAULT 0,
	`scoreBreakdown` text,
	`aiSummary` text,
	`status` enum('new','qualifying','qualified','escalated','contacted','converted','disqualified') NOT NULL DEFAULT 'new',
	`chatTranscript` text,
	`escalatedAt` timestamp,
	`escalatedTo` varchar(256),
	`agentNotes` text,
	`source` varchar(128) DEFAULT 'website',
	`utmSource` varchar(128),
	`utmCampaign` varchar(128),
	`ipAddress` varchar(64),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `africa_leads_id` PRIMARY KEY(`id`)
);
