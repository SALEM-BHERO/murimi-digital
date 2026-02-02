"use client";

import { ScanLine, Map, BookOpen, Sprout } from "lucide-react";
import { DashboardHeader } from "@/components/dashboard/header";
import { FeatureCard } from "@/components/dashboard/feature-card";
import Link from "next/link";
import { useTranslation } from "@/lib/contexts/language-context";

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col min-h-full">
      <DashboardHeader />
      <div className="px-6 py-2">
        <p className="text-sm font-medium text-primary/80">
          {t('greeting')} <span className="text-muted-foreground font-normal">{t('welcome')}</span>
        </p>
      </div>

      <div className="flex-1 px-6 -mt-6">
        <div className="grid gap-6 pb-8">
          {/* Stats Overview */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-card p-3 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center text-center">
              <span className="text-2xl font-bold text-primary">0</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">{t('scans')}</span>
            </div>
            <div className="bg-card p-3 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center text-center">
              <span className="text-2xl font-bold text-emerald-600">--</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">{t('health')}</span>
            </div>
            <div className="bg-card p-3 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center text-center">
              <span className="text-sm font-bold text-blue-600 mt-2">{t('active')}</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">{t('ai_dr')}</span>
            </div>
          </div>

          {/* Main Action - Scan */}
          <section className="bg-card rounded-2xl p-6 shadow-lg border border-primary/10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <ScanLine className="h-24 w-24" />
            </div>
            <div className="relative z-10">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-xl font-bold text-foreground mb-1">{t('diagnose_crop')}</h2>
                  <p className="text-sm text-muted-foreground mb-4">{t('diagnose_description')}</p>
                </div>
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <ScanLine className="h-6 w-6" />
                </div>
              </div>
              <Link href="/scan" className="block w-full text-center py-3 bg-primary text-primary-foreground font-semibold rounded-xl shadow-md hover:bg-primary/90 transition-all active:scale-95">
                {t('start_diagnosis')}
              </Link>
            </div>
          </section>

          <h3 className="text-md font-semibold mt-4 text-foreground/80">{t('quick_access')}</h3>

          <div className="grid gap-4">
            <FeatureCard
              title={t('find_suppliers')}
              description={t('suppliers_description')}
              icon={Map}
              href="/shops"
              color="text-blue-600 bg-blue-50"
            />

            <FeatureCard
              title={t('farming_guide')}
              description={t('guide_description')}
              icon={BookOpen}
              href="/learn"
              color="text-amber-600 bg-amber-50"
            />

            <FeatureCard
              title={t('my_crops')}
              description={t('crops_description')}
              icon={Sprout}
              href="/crops"
              color="text-emerald-600 bg-emerald-50"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
