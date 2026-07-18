import Sidebar from "@/components/layouts/Sidebar";
import TopBar from "@/components/layouts/TopBar";
import { useTranslations } from "next-intl";

export default function BookingsPage(){
    const t = useTranslations('BookingsPage');
    return(
        <div className="flex min-h-screen" style={{ background: '#F8FAFC' }}>
      <Sidebar activePage="bookings" type="business" businessName="Omnibook Business" />

      <div className="flex-1 lg:ml-72 min-w-0">
        <TopBar
          title={t('title')}
          breadcrumbs={[t('home'), t('business'), t('bookings')]}
        />
      </div>

      {/* Main */}
        <div>
            <h1>Soon...</h1>
        </div>
    </div>
    )
}