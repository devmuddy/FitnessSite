"use client";

import React from 'react';
import { Grid2x2PlusIcon, MenuIcon, Waves } from 'lucide-react';
import { Sheet, SheetContent, SheetFooter } from '@/components/ui/sheet';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function FloatingHeader() {
	const [open, setOpen] = React.useState(false);

	const links = [
		{
			label: 'About',
			href: '#about',
		},
		{
			label: 'Programs',
			href: '#programs',
		},
		{
			label: 'Testimonials',
			href: '#testimonials',
		},
		{
			label: 'Contact',
			href: '#contact',
		},
	];

	return (
		<header
			className={cn(
				'sticky top-5 z-50',
				'mx-auto w-full max-w-3xl rounded-lg border shadow-sm',
				'bg-white border-gray-200',
			)}
		>
			<nav className="mx-auto flex items-center justify-between p-1.5">
				<div className="hover:bg-gray-50 flex cursor-pointer items-center gap-2 rounded-md px-2 py-1 duration-100">
					<div className="bg-primary p-1 rounded-md">
						<Waves className="size-4 text-white" />
					</div>
					<p className="font-mono text-base font-bold text-primary">Keft Fitness</p>
				</div>
				<div className="hidden items-center gap-1 lg:flex">
					{links.map((link) => (
						<a
							key={link.label}
							className="text-gray-700 hover:text-primary hover:bg-gray-50 px-3 py-2 rounded-md transition-all duration-200 font-medium"
							href={link.href}
						>
							{link.label}
						</a>
					))}
				</div>
				<div className="flex items-center gap-2">
					<Button size="sm" className="bg-primary hover:bg-primary/90 text-white">
						Join Now
					</Button>
					<Sheet open={open} onOpenChange={setOpen}>
						<Button
							size="icon"
							variant="outline"
							onClick={() => setOpen(!open)}
							className="lg:hidden"
						>
							<MenuIcon className="size-4" />
						</Button>
						<SheetContent
							className="gap-0"
							showClose={false}
							side="left"
						>
							<div className="grid gap-y-2 overflow-y-auto px-4 pt-12 pb-5">
								{links.map((link) => (
									<a
										key={link.label}
										className="text-gray-700 hover:text-primary hover:bg-gray-50 px-3 py-2 rounded-md transition-all duration-200 font-medium justify-start"
										href={link.href}
										onClick={() => setOpen(false)}
									>
										{link.label}
									</a>
								))}
							</div>
							<SheetFooter>
								<Button variant="outline">Book Class</Button>
								<Button className="bg-primary hover:bg-primary/90 text-white">Join Now</Button>
							</SheetFooter>
						</SheetContent>
					</Sheet>
				</div>
			</nav>
		</header>
	);
}
