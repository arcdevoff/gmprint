import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import { Inter } from 'next/font/google';
import MainProvider from '@/components/providers/MainProvider';
import '@/styles/global.scss';
import React, { Suspense } from 'react';
import { SettingService } from '@/services/setting.service';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  metadataBase: new URL(process.env.DOMAIN),
  title: `Типография ${process.env.SITENAME} – печать постеры, баннеры, пленки, таблички, плоттерная резка и прочей полиграфической продукции`,
  keywords: `${process.env.SITENAME},  постеры, баннеры, пленки, таблички, плоттерная резка, дешево, заказ, заказать, изготовление, компании, листовая, напечатать, недорого, онлайн, офсетная, печатная, печать, полиграфии, полиграфиче`,
  description: `Печать постеры, баннеры, пленки, таблички, плоттерная резка и прочей полиграфической продукции. недорого, онлайн, офсетная, печатная, печать, полиграфии, полиграфиче`,
};

export default async function RootLayout({ children }) {
  return (
    <MainProvider>
      <html lang="ru">
        <body className={inter.className}>
          <div className="container">
            <Header />
            {children}
          </div>
          <Footer />
        </body>
      </html>
    </MainProvider>
  );
}
