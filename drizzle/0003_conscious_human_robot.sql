CREATE TABLE `poke_price_history` (
	`id` int AUTO_INCREMENT NOT NULL,
	`cardId` varchar(64) NOT NULL,
	`tcgLow` float,
	`tcgMid` float,
	`tcgHigh` float,
	`tcgMarket` float,
	`cmAvg` float,
	`cmLow` float,
	`cmTrend` float,
	`cmAvg7` float,
	`cmAvg30` float,
	`checkedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `poke_price_history_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `poke_wishlist` (
	`id` int AUTO_INCREMENT NOT NULL,
	`cardId` varchar(64) NOT NULL,
	`cardName` varchar(256) NOT NULL,
	`setName` varchar(256),
	`imageUrl` text,
	`variant` varchar(64) DEFAULT 'holofoil',
	`targetPriceUsd` float,
	`targetPriceEur` float,
	`notes` text,
	`alerted` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `poke_wishlist_id` PRIMARY KEY(`id`)
);
