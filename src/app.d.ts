declare namespace App {
	interface Locals {
		user: {
			id: string;
			email: string;
			displayName: string;
			plan: string;
		} | null;
		visitorId: string;
	}
}

