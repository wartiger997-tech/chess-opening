declare namespace App {
	interface Locals {
		user: {
			id: string;
			email: string;
			displayName: string;
		} | null;
		visitorId: string;
	}
}

