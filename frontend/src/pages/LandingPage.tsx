import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight, Compass, MapPin, Users, CalendarDays, Plane,
  MessageCircle, Heart, Sparkles, ShieldCheck, Search, Globe2,
  Coffee, Navigation, Plus, Clock3, Map, UserRoundSearch,
} from 'lucide-react';

const destinations = [
  { city: 'Tokyo', country: 'Japan', image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=900&q=85', note: 'Culture, food & city walks' },
  { city: 'Paris', country: 'France', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=85', note: 'Coffee, art & conversations' },
  { city: 'New Delhi', country: 'India', image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=900&q=85', note: 'Explore your own city' },
  { city: 'Barcelona', country: 'Spain', image: 'https://images.unsplash.com/photo-1511527661048-7fe73d85e9a4?auto=format&fit=crop&w=900&q=85', note: 'Beach days & local life' },
];

const discoveryItems = [
  { title: 'Meet people', description: 'Find locals and travellers who share your interests.', detail: 'PEOPLE', icon: Users, href: '/explore', action: 'Explore people' },
  { title: 'Join a meetup', description: 'Coffee, food walks, photography and more.', detail: 'COMMUNITY', icon: Coffee, href: '/meetups', action: 'Browse meetups' },
  { title: 'Find a travel buddy', description: 'Discover trips and people heading your way.', detail: 'TRAVEL', icon: Plane, href: '/trips', action: 'Explore trips' },
  { title: 'Explore the map', description: 'See what is happening across different places.', detail: 'DISCOVER', icon: Map, href: '/map', action: 'Open map' },
];

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchDestination, setSearchDestination] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchDestination.trim();
    navigate(query ? `/explore?search=${encodeURIComponent(query)}` : '/explore');
  };

  return (
    <div className="bg-[#F7F8F5] text-[#17231F]">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#E7EBE5]">
        <div className="absolute -right-32 -top-40 h-[34rem] w-[34rem] rounded-full bg-[#DCEBE2]/70 blur-3xl pointer-events-none" />
        <div className="absolute left-0 bottom-0 h-64 w-64 rounded-full bg-[#E9EFE8]/70 blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-14 sm:pb-20">
          <div className="grid lg:grid-cols-[1.05fr_.95fr] gap-12 items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D9E5DC] bg-white/80 px-3.5 py-2 text-[11px] font-bold tracking-[.13em] text-[#28634B] uppercase">
                <Sparkles className="w-3.5 h-3.5" /> Real people. Real-world connections.
              </div>
              <h1 className="mt-7 text-[2.8rem] sm:text-6xl lg:text-[4.35rem] leading-[1.04] tracking-[-.045em] font-semibold text-[#14251E]">
                The world feels<br />smaller when you<br /><span className="font-serif italic font-normal text-[#287451]">meet your people.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base sm:text-lg leading-8 text-[#66736B]">
                Find people to explore with, join a local meetup or turn a solo trip into a shared story. Your next connection starts here.
              </p>

              <form onSubmit={handleSearch} className="mt-8 max-w-xl rounded-2xl border border-[#E2E8E1] bg-white p-2 shadow-[0_16px_45px_rgba(24,49,37,.08)]">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <div className="flex min-w-0 flex-1 items-center gap-3 px-3 py-2">
                    <MapPin className="h-5 w-5 shrink-0 text-[#347957]" />
                    <div className="min-w-0 flex-1">
                      <label htmlFor="destination" className="block text-[10px] font-bold uppercase tracking-[.14em] text-[#849087]">Where do you want to connect?</label>
                      <input id="destination" value={searchDestination} onChange={e => setSearchDestination(e.target.value)} placeholder="Enter a city or destination" className="mt-1 w-full bg-transparent text-sm font-medium text-[#17231F] outline-none placeholder:text-[#A5AEA7]" />
                    </div>
                  </div>
                  <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#174B36] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#103B2A]">
                    Discover <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>

              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#77847B]">
                <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-[#347957]" /> Safety-minded community</span>
                <span className="inline-flex items-center gap-1.5"><Globe2 className="h-4 w-4 text-[#347957]" /> Connect across the world</span>
              </div>
            </div>

            {/* Editorial visual / quick actions */}
            <div className="relative mx-auto w-full max-w-[540px]">
              <div className="relative overflow-hidden rounded-[2rem] bg-[#183D2D] p-5 sm:p-7 shadow-[0_28px_70px_rgba(18,48,33,.18)]">
                <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85" alt="Friends exploring a city together" className="h-[290px] sm:h-[355px] w-full rounded-[1.4rem] object-cover opacity-90" />
                <div className="absolute inset-x-5 bottom-5 sm:inset-x-7 sm:bottom-7 rounded-2xl border border-white/20 bg-[#10271D]/85 p-4 sm:p-5 text-white backdrop-blur-md">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#B8D8C4]">Better together</p>
                      <p className="mt-1 text-xl font-semibold">Make room for a new story.</p>
                    </div>
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D7E9DC] text-[#174B36]"><Heart className="h-5 w-5" /></div>
                  </div>
                </div>
              </div>
              <div className="absolute -left-5 top-8 hidden sm:flex items-center gap-3 rounded-2xl border border-[#E6EBE4] bg-white p-3.5 shadow-xl">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF2EC] text-[#286747]"><Coffee className="h-5 w-5" /></div>
                <div><p className="text-xs font-bold text-[#20352A]">Coffee & conversations</p><p className="mt-0.5 text-[10px] text-[#89958C]">Meet in your city</p></div>
              </div>
              <div className="absolute -right-3 bottom-20 hidden sm:flex items-center gap-2 rounded-2xl border border-[#E6EBE4] bg-white px-4 py-3 shadow-xl">
                <span className="h-2.5 w-2.5 rounded-full bg-[#4B9A69]" />
                <span className="text-xs font-semibold text-[#34483B]">Your next adventure awaits</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ONE-GLANCE DISCOVERY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-7">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#43805D]">Start exploring</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#172A20]">What brings you here?</h2>
            <p className="mt-2 text-sm text-[#78847B]">Everything you need, right here on the home page.</p>
          </div>
          <Link to="/explore" className="inline-flex items-center gap-2 text-sm font-semibold text-[#286747] hover:text-[#173F2D]">Explore the community <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {discoveryItems.map(item => {
            const Icon = item.icon;
            return (
              <Link key={item.title} to={item.href} className="group rounded-2xl border border-[#E5EAE3] bg-white p-5 sm:p-6 transition duration-200 hover:-translate-y-1 hover:border-[#BFD5C5] hover:shadow-[0_18px_40px_rgba(24,49,37,.07)]">
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDF4EE] text-[#286747] transition group-hover:bg-[#174B36] group-hover:text-white"><Icon className="h-5 w-5" /></div>
                  <span className="text-[9px] font-bold tracking-[.16em] text-[#9AA59C]">{item.detail}</span>
                </div>
                <h3 className="mt-7 text-lg font-semibold text-[#20352A]">{item.title}</h3>
                <p className="mt-2 min-h-[44px] text-sm leading-6 text-[#7A867D]">{item.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#286747]">{item.action}<ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" /></span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* MISSED CONNECTIONS FEATURE TEASER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20">
        <div className="relative overflow-hidden rounded-[1.8rem] bg-[#142C22] px-6 py-8 sm:px-10 sm:py-10 text-white">
          <div className="absolute -right-10 -top-24 h-72 w-72 rounded-full border-[1px] border-white/10" />
          <div className="absolute -right-1 -top-16 h-56 w-56 rounded-full border-[1px] border-white/10" />
          <div className="relative grid md:grid-cols-[1fr_auto] gap-8 items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.17em] text-[#B7D9C1]"><UserRoundSearch className="h-4 w-4" /> A new kind of connection</span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">Some encounters deserve a second chance.</h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-white/65">Saw someone at a café, on a trip or across a crowded place but never got to say hello? We’re shaping a safer way to reconnect through shared memories — without exposing anyone’s private location.</p>
            </div>
            <div className="relative">
              <div className="flex h-20 w-20 items-center justify-center rounded-[1.6rem] border border-white/15 bg-white/10 text-[#C5E2CD]"><Search className="h-9 w-9" /></div>
              <span className="absolute -right-3 -top-3 rounded-full bg-[#DCEBDD] px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-[#174B36]">Coming soon</span>
            </div>
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="border-y border-[#E6EBE4] bg-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#43805D]">Find your next place</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#172A20]">Places bring people together.</h2>
              <p className="mt-2 text-sm text-[#78847B]">Start with a city. The connections follow.</p>
            </div>
            <Link to="/explore" className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-[#286747]">All destinations <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {destinations.map(dest => (
              <Link key={dest.city} to={`/explore?city=${encodeURIComponent(dest.city)}`} className="group relative h-56 sm:h-72 overflow-hidden rounded-2xl bg-[#20352A]">
                <img src={dest.image} alt={dest.city} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07150E]/85 via-[#07150E]/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white">
                  <p className="text-xl sm:text-2xl font-semibold">{dest.city}</p>
                  <p className="mt-0.5 text-xs text-white/75">{dest.country}</p>
                  <p className="mt-3 hidden sm:block text-[10px] text-white/70">{dest.note}</p>
                </div>
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition group-hover:bg-white group-hover:text-[#174B36]"><ArrowRight className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS + CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid lg:grid-cols-[.8fr_1.2fr] gap-12 items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#43805D]">Simple by design</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#172A20]">From hello to a shared adventure.</h2>
            <p className="mt-4 text-sm leading-7 text-[#78847B]">No complicated steps. Find the kind of connection you’re looking for and take it at your own pace.</p>
            <Link to="/signup" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#174B36] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#103B2A]">Join FindingMate <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { n: '01', title: 'Discover', text: 'Explore people, meetups and trips in places that interest you.', icon: Compass },
              { n: '02', title: 'Connect', text: 'Start a conversation and find common interests.', icon: MessageCircle },
              { n: '03', title: 'Meet safely', text: 'Plan a public meetup and make a memory together.', icon: ShieldCheck },
            ].map(step => {
              const Icon = step.icon;
              return <div key={step.n} className="rounded-2xl border border-[#E5EAE3] bg-white p-5">
                <div className="flex items-center justify-between"><span className="text-xs font-bold tracking-widest text-[#8A9A8D]">{step.n}</span><Icon className="h-5 w-5 text-[#347957]" /></div>
                <h3 className="mt-8 text-lg font-semibold text-[#20352A]">{step.title}</h3>
                <p className="mt-2 text-xs leading-6 text-[#7A867D]">{step.text}</p>
              </div>;
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
