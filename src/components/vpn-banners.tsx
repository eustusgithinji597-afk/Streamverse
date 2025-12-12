
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";

const vpnDeals = [
    {
        name: 'NordVPN',
        description: 'Blazing speeds and ironclad security. Get a special 2-year plan deal.',
        logo: '/nordvpn-logo.svg', // Assuming you'll add these logos to your public folder
        link: process.env.NEXT_PUBLIC_AFFILIATE_LINK_NORDVPN || '#',
    },
    {
        name: 'Surfshark',
        description: 'One account for all your devices. Unlimited simultaneous connections.',
        logo: '/surfshark-logo.svg',
        link: process.env.NEXT_PUBLIC_AFFILIATE_LINK_SURFSHARK || '#',
    },
    {
        name: 'ExpressVPN',
        description: 'The VPN that just works. Fast, private, and secure internet.',
        logo: '/expressvpn-logo.svg',
        link: process.env.NEXT_PUBLIC_AFFILIATE_LINK_EXPRESSVPN || '#',
    }
];


export function VpnBanners() {
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Unlock More Content with a VPN</h2>
            <p className="text-muted-foreground max-w-3xl">
                Some movies and TV shows are only available in certain countries. A VPN allows you to change your virtual location to access a wider library of content from services you're already subscribed to.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {vpnDeals.map((vpn) => (
                    <Card key={vpn.name} className="flex flex-col">
                        <CardHeader>
                            {/* In a real app, you would use an Image component here */}
                            {/* For now, we'll just display the name */}
                            <CardTitle>{vpn.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-1 flex flex-col">
                            <CardDescription className="flex-1">{vpn.description}</CardDescription>
                            <Button asChild className="mt-4 w-full">
                                <a href={vpn.link} target="_blank" rel="noopener noreferrer sponsored">
                                    Get {vpn.name}
                                </a>
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
             <p className="text-xs text-muted-foreground text-center">
                Disclosure: We may earn a commission if you purchase a VPN through our links, at no extra cost to you. This helps support our platform.
            </p>
        </div>
    );
}
