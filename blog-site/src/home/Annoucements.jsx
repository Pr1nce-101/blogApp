import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import IconCircle from "../ui/IconCircle";
import { useState, useEffect } from 'react';
import Avatar from "../ui/Avatar";
import useFetch from "../hooks/useFetch";
import { getAnnouncements } from "../api/announcements";

const banner = {
  teal: 'bg-teal',
  moss: 'bg-moss',
  clay: 'bg-clay',
  slate: 'bg-[#7a8f86]',
}


function AnnouncementSlide({ date, color, title, text }) {
  return (
    <div className="shrink-0 w-full md:w-1/3 px-3">
      <div className="overflow-hidden rounded-3xl bg-cream">

        <div className={`${color} flex h-32 items-end p-7 text-3xl font-bold tracking-tight text-cream`}>
            {date}
        </div>

        <div className="p-7">
            <h3 className="text-xl font-semibold text-forest">{title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-moss">{text}</p>

            <div className="mt-6 flex items-center gap-3">
            <Avatar name="Admin" />
            <span className="text-sm font-medium text-moss">Posted by Admin</span>
            </div>
        </div>
    </div>
 
    </div>
  )
}

export default function Announcements() {

    const [index, setIndex] = useState(0)

    const [visible, setVisible] = useState(3)

    const { data, loading } = useFetch(getAnnouncements)

    const announcements = data ?? []

    useEffect(() => {
        const handleResize = () => {
        // Set 1 visible item on mobile (< 768px), 3 on web/desktop
        setVisible(window.innerWidth < 768 ? 1 : 3);
        };

        handleResize(); // Run once on mount to set initial screen size
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);  

    const max = Math.max(0, announcements.length - visible)

    const next = () => setIndex(i => i >= max ? 0 : i + 1)

    const prev = () => setIndex(i => i <= 0 ? max : i - 1)
 

    if (loading) return null

    if (announcements.length === 0) return null

    return(
        <section className="bg-forest py-24">
            <Container>
                <div className="flex items-end justify-between pb-10">
                    <SectionHeading
                        label="Announcements"
                        title="What's happening at the office"
                        subtitle="The latest new from the admin team, in one place"
                        dark
                        align="left"
                    />

                <div className="flex gap-5">
                    <button onClick={prev}>
                        <IconCircle>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-left preview-icon"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
                        </IconCircle>
                    </button>

                    <button onClick={next}>
                        <IconCircle>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right preview-icon"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                        </IconCircle>
                    </button> 

                </div>
                </div>
            <div className="overflow-hidden">
                <div className="flex transition-transform duration-400"
                    style={{ transform: `translateX(-${index * (100 / visible)}%)` }}>
                    {announcements.map((a) => (
                    <AnnouncementSlide key={a.id} date={a.dateLabel} color={banner[a.color]} title={a.title} text={a.text} />
                    ))}
                </div>
                </div>
            </Container>
        </section>
    );
}