import './globals.css';
import type {Metadata} from 'next';
import {LayoutFrame} from '@/components/Site';
export const metadata:Metadata={title:'FINE WATERS | Pure Water, Thoughtfully Made',description:'Bottled water, sachet water and dispenser water with nationwide delivery across Nigeria.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><LayoutFrame>{children}</LayoutFrame></body></html>}
