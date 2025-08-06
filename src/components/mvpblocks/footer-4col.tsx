import {Check, ChevronRight, Dribbble, Facebook, Github, Instagram, Mail, MapPin, Phone, Twitter,} from 'lucide-react';
import {ReactNode} from "react";
import {Input} from "@/components/ui/input";
import {InputNewsletter} from "@/components/ui/input-newsletter";
import Image from "next/image";

const data = {
    facebookLink: 'https://facebook.com/mvpblocks',
    instaLink: 'https://instagram.com/mvpblocks',
    twitterLink: 'https://twitter.com/mvpblocks',
    githubLink: 'https://github.com/mvpblocks',
    dribbbleLink: 'https://dribbble.com/mvpblocks',
    services: {
        webdev: '/web-development',
        webdesign: '/web-design',
        marketing: '/marketing',
        googleads: '/google-ads',
    },
    about: {
        history: '/company-history',
        team: '/meet-the-team',
        handbook: '/employee-handbook',
        careers: '/careers',
    },
    help: {
        faqs: '/faqs',
        support: '/support',
        livechat: '/live-chat',
    },
    contact: {
        email: 'hello@mvpblocks.com',
        phone: '+91 8637373116',
        address: 'Kolkata, West Bengal, India',
    },
    company: {
        name: 'Mvpblocks',
        description:
            'Building beautiful and functional web experiences with modern technologies. We help startups and businesses create their digital presence.',
        logo: '/logo.webp',
    },
};

const socialLinks = [
    {icon: Facebook, label: 'Facebook', href: data.facebookLink},
    {icon: Instagram, label: 'Instagram', href: data.instaLink},
    {icon: Twitter, label: 'Twitter', href: data.twitterLink},
    {icon: Github, label: 'GitHub', href: data.githubLink},
    {icon: Dribbble, label: 'Dribbble', href: data.dribbbleLink},
];

const aboutLinks = [
    {text: 'Company History', href: '#'},
    {text: 'Meet the Team', href: '#'},
    {text: 'Employee Handbook', href: '#'},
    {text: 'Careers', href: '#'},
];

const serviceLinks = [
    {text: 'Web Development', href: '#'},
    {text: 'Web Design', href: '#'},
    {text: 'Marketing', href: '#'},
    {text: 'Google Ads', href: '#'},
];

const helpfulLinks = [
    {text: 'FAQs', href: '#'},
    {text: 'Support', href: '#'},
    {text: 'Live Chat', href: '#'},
];

const contactInfo = [
    {icon: Mail, text: data.contact.email},
    {icon: Phone, text: data.contact.phone},
    {icon: MapPin, text: data.contact.address, isAddress: true},
];

// TODO: Configurer tailwindcss avec comme font "Onest" pour la page et "Plus Jakarta Sans" pour le footer

function FooterColumnList({items, icon}: { items: { text: string; href?: string; }[]; icon?: ReactNode }) {
    return (
        <ul className="mt-8 space-y-4 text-sm">
            {items.map(({text, href}) => (
                <li key={text}>
                    <a
                        className="font-normal transition flex gap-2 items-center"
                        href={href}
                    >
                        {icon}
                        <span>{text}</span>
                    </a>
                </li>
            ))}
        </ul>
    );
}

function FooterColumn({title, items, icon, children}: {
    title: string;
    items?: { text: string; href?: string; }[];
    icon: ReactNode;
    children?: ReactNode;
}) {
    return (
        <div className="text-center sm:text-left">
            <p className="text-lg font-medium">{title}</p>
            <ul className="mt-8 space-y-4 text-sm">
                {items && items.length > 0 ? (
                    <FooterColumnList items={items} icon={icon}/>
                ) : children}
            </ul>
        </div>
    );
}

export default function Footer4Col() {
    return (
        <footer className="bg-[#1E1A4D] text-white w-full pb-10">
            <div className="mx-auto max-w-screen-2xl px-4 pt-16 pb-6 sm:px-6 lg:px-8 lg:pt-24">
                <div className="grid grid-cols-1 gap-20 lg:grid-cols-4">

                    {/* Colonne 1 : Logo + Horaires */}
                    <div>
                        <div className="flex justify-center sm:justify-start items-center gap-2">
                            <div className="relative bg-white px-2 py-1">
                                <Image
                                    src="/assets/logo.png"
                                    alt="Logo Ambassade du Bénin"
                                    className="w-full max-w-52 h-auto"
                                    width={200}
                                    height={100}
                                />
                            </div>
                        </div>

                        <p className="mt-6 leading-relaxed text-center sm:text-left max-w-md">
                            Ouvert du Lundi au Vendredi
                        </p>
                        <ul className="mt-2 font-bold leading-6 text-center sm:text-left">
                            <li>Matin : 08h30 à 13h00</li>
                            <li>Pause : 13h00 à 14h00</li>
                            <li>Après-midi : 14h00 à 17h30</li>
                        </ul>

                        <p className="mt-4 leading-relaxed text-center sm:text-left">Dépôt des dossiers :</p>
                        <p className="font-bold leading-6 text-center sm:text-left">- 8h30 à 11h00</p>

                        <p className="mt-4 leading-relaxed text-center sm:text-left">Retrait des dossiers :</p>
                        <p className="font-bold leading-6 text-center sm:text-left">- 14h00 à 16h30 (48h plus tard)</p>
                    </div>

                    {/* Colonne 2 : Services */}
                    <FooterColumn
                        title="Services"
                        items={serviceLinks}
                        icon={<Check className="size-4 text-[#83CD20]"/>}
                    />

                    {/* Colonne 3: Useful Links */}
                    <FooterColumn
                        title="Useful Links"
                        items={helpfulLinks}
                        icon={<ChevronRight className="size-4 text-[#83CD20]"/>}
                    />

                    {/* Colonne 4 : newsletter */}
                    <FooterColumn
                        title="Subscribe Our Newsletter"
                        icon={null}
                    >
                        <p className="mb-6">
                            Corporate business typically refers to large-scale mansola it.
                        </p>
                        <InputNewsletter/>
                    </FooterColumn>
                </div>
            </div>
        </footer>
    );
}
