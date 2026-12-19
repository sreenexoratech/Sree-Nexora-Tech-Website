import React from 'react';
import { TechBackground } from '../components/common/TechBackground';
import { SEOHead } from '../components/common/SEOHead';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ProtectedPortrait } from '../components/common/ProtectedPortrait';
import { SocialLinks } from '../components/common/SocialLinks';
import { ContactCTA } from '../components/common/ContactCTA';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { companyData } from '../data/company';
import { teamMembersData } from '../data/team';
import { getOrganizationSchema, getBreadcrumbSchema } from '../lib/schema';
import founderPhoto from '../assets/founder-lokananthan.jpg';
import directorPhoto from '../assets/director-nithyasree.jpg';
import {
  Users,
  UserCheck,
  Briefcase,
  Code2,
  TrendingUp,
  Megaphone,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';

const getDepartmentBadgeIcon = (department: string) => {
  switch (department) {
    case 'Engineering':
      return <Code2 className="w-3.5 h-3.5 text-[#00C8FF]" />;
    case 'Business Development':
      return <TrendingUp className="w-3.5 h-3.5 text-[#00C8FF]" />;
    case 'Digital Marketing':
      return <Megaphone className="w-3.5 h-3.5 text-[#00C8FF]" />;
    default:
      return <Briefcase className="w-3.5 h-3.5 text-[#00C8FF]" />;
  }
};

export const OurTeamPage: React.FC = () => {
  return (
    <div className="relative pt-8 pb-20 overflow-hidden bg-[#03050A]">
      <SEOHead
        title="Our Team | Leadership, Engineers & Growth Specialists | Sree Nexora Tech"
        description="Meet the leadership and core team behind Sree Nexora Tech Pvt Ltd—our Founder & Manager, Director & HR, web and software developers, business development executive, and digital marketing specialist."
        keywords="Sree Nexora Tech team, Lokananthan A Founder Manager, NithyaSree T Director HR, web and software developers Tamil Nadu, Nexora Tech leadership"
        canonicalPath="/our-team"
        jsonLd={[
          getOrganizationSchema(),
          getBreadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Our Team', url: '/our-team' }
          ])
        ]}
      />

      <TechBackground />

      {/* ========================================================
          PAGE HEADER
         ======================================================== */}
      <ScrollReveal direction="up" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 bg-[#070D18]/90 border border-[#00C8FF]/35 text-[#00C8FF] shadow-[0_0_20px_rgba(0,200,255,0.2)] backdrop-blur-md">
          <Users className="w-3.5 h-3.5 text-[#00C8FF]" />
          <span>OUR TEAM</span>
        </div>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#F8FAFC] tracking-tight leading-[1.15] max-w-4xl mx-auto">
          The People Powering{' '}
          <span className="bg-gradient-to-r from-[#258BFF] via-[#00C8FF] to-[#1264FF] bg-clip-text text-transparent">
            Sree Nexora Tech
          </span>
        </h1>
        <p className="mt-6 text-base sm:text-lg text-[#AAB7C8] max-w-3xl mx-auto leading-relaxed">
          Meet the leadership, software engineers, business development, and digital growth
          specialists dedicated to delivering dependable technology for every client.
        </p>
      </ScrollReveal>

      {/* ========================================================
          LEADERSHIP SECTION (Founder & Manager, Director & HR)
         ======================================================== */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 z-10">
        <SectionHeading
          badge="LEADERSHIP & MANAGEMENT"
          badgeIcon={<UserCheck className="w-3.5 h-3.5" />}
          title="Executive Leadership"
          highlightedWord="Leadership"
          subtitle="Guiding engineering excellence, operations, talent culture, and client trust across Tamil Nadu and Pan-India."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {companyData.leadership.map((leader) => {
            const portraitSrc = leader.id === 'founder' ? founderPhoto : directorPhoto;
            return (
              <ScrollReveal key={leader.id} direction="up">
                <div className="h-full p-7 sm:p-9 rounded-[22px] bg-[#070D18]/90 border border-[#258BFF]/25 hover:border-[#00C8FF]/45 transition-all duration-300 backdrop-blur-2xl relative overflow-hidden shadow-[0_20px_50px_rgba(3,5,10,0.95)] flex flex-col">
                  <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-[#1264FF]/15 rounded-full blur-[100px] pointer-events-none" />
                  <div className="absolute top-0 right-0 w-60 h-60 bg-[#00C8FF]/10 rounded-full blur-[100px] pointer-events-none" />

                  <div className="relative flex flex-col sm:flex-row gap-6 items-center sm:items-start">
                    <div className="w-full max-w-[200px] sm:w-44 flex-shrink-0">
                      <div className="relative">
                        <div className="absolute -inset-1 rounded-[20px] bg-gradient-to-br from-[#00C8FF]/40 via-[#258BFF]/20 to-[#1264FF]/40 blur-md opacity-70 pointer-events-none" />
                        <ProtectedPortrait
                          src={portraitSrc}
                          alt={`${leader.name}, ${leader.role} of ${companyData.legalName}`}
                          className="relative w-full aspect-[3/4] rounded-[16px] border border-[#00C8FF]/35 bg-[#03050A] shadow-[0_14px_35px_rgba(0,200,255,0.16)]"
                        />
                      </div>
                    </div>

                    <div className="flex-1 text-center sm:text-left space-y-3">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1264FF]/15 border border-[#00C8FF]/30 text-[11px] font-mono font-bold tracking-wider text-[#00C8FF] uppercase">
                        <UserCheck className="w-3.5 h-3.5" />
                        <span>{leader.badge}</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F8FAFC] tracking-tight">
                        {leader.name}
                      </h2>
                      <p className="text-sm font-semibold text-[#00C8FF]">
                        {leader.role} &bull; {companyData.legalName}
                      </p>
                      <p className="text-xs sm:text-sm text-[#AAB7C8] leading-relaxed">
                        {leader.bio}
                      </p>
                    </div>
                  </div>

                  <div className="relative mt-6 pt-5 border-t border-[#258BFF]/20 space-y-4 mt-auto">
                    <div className="flex flex-wrap justify-center sm:justify-start gap-2.5">
                      {leader.phones.map((phone) => (
                        <a
                          key={phone.raw}
                          href={`tel:${phone.raw}`}
                          className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#03050A]/90 border border-[#258BFF]/30 hover:border-[#00C8FF]/60 text-xs font-mono font-semibold text-[#F8FAFC] hover:text-[#00C8FF] transition-all duration-200"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#00C8FF] flex-shrink-0" />
                          <span>{phone.display}</span>
                        </a>
                      ))}
                      <a
                        href={`mailto:${leader.email}`}
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#03050A]/90 border border-[#258BFF]/30 hover:border-[#00C8FF]/60 text-xs font-mono font-semibold text-[#F8FAFC] hover:text-[#00C8FF] transition-all duration-200"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#00C8FF] flex-shrink-0" />
                        <span className="truncate max-w-[220px]">{leader.email}</span>
                      </a>
                      <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0A1424]/70 border border-[#258BFF]/20 text-xs font-medium text-[#AAB7C8]">
                        <MapPin className="w-3.5 h-3.5 text-[#00C8FF] flex-shrink-0" />
                        <span>{companyData.headquarters.addressLine}</span>
                      </div>
                    </div>

                    <div className="flex justify-center sm:justify-start">
                      <SocialLinks
                        links={leader.socials}
                        showLabels
                        iconClassName="px-3.5 py-2 rounded-xl bg-[#03050A]/90 border-[#258BFF]/30 hover:border-[#00C8FF]/60 text-[#F8FAFC] hover:text-[#00C8FF] hover:bg-[#0A1424]/90 text-xs font-semibold"
                      />
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* ========================================================
          CORE TEAM MEMBERS
         ======================================================== */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 z-10">
        <SectionHeading
          badge="CORE SPECIALISTS"
          badgeIcon={<Briefcase className="w-3.5 h-3.5" />}
          title="Engineering, Growth & Marketing Team"
          highlightedWord="Growth & Marketing"
          subtitle="Dedicated professionals building software, accelerating client success, and scaling digital presence."
          align="center"
        />

        <div className="flex flex-wrap justify-center gap-7">
          {teamMembersData.map((member, index) => (
            <ScrollReveal
              key={member.id}
              direction="up"
              delay={index * 0.06}
              className="w-full sm:w-[calc(50%-14px)] lg:w-[calc(33.333%-19px)]"
            >
              <article className="group h-full p-6 rounded-[22px] bg-[#070D18]/90 border border-[#258BFF]/25 hover:border-[#00C8FF]/50 transition-all duration-300 backdrop-blur-xl shadow-[0_14px_38px_rgba(3,5,10,0.88)] hover:shadow-[0_20px_50px_rgba(0,200,255,0.18)] flex flex-col relative overflow-hidden">
                <div className="absolute -top-16 -right-16 w-40 h-40 bg-[#00C8FF]/10 rounded-full blur-[70px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                {/* Portrait */}
                <div className="relative w-full max-w-[260px] mx-auto mb-6">
                  <div className="absolute -inset-1 rounded-[20px] bg-gradient-to-br from-[#00C8FF]/35 via-[#258BFF]/15 to-[#1264FF]/35 blur-md opacity-60 group-hover:opacity-90 transition-opacity pointer-events-none" />
                  <ProtectedPortrait
                    src={member.photo}
                    alt={`${member.name}, ${member.role} at ${companyData.legalName}`}
                    className="relative w-full aspect-[3/4] rounded-[16px] border border-[#00C8FF]/30 bg-[#03050A] shadow-[0_12px_32px_rgba(0,200,255,0.14)]"
                  />
                </div>

                {/* Member Details */}
                <div className="text-center flex-1 flex flex-col">
                  <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-[#0A1424]/90 border border-[#258BFF]/25 text-[11px] font-mono font-bold tracking-wider text-[#00C8FF] uppercase mx-auto mb-3">
                    {getDepartmentBadgeIcon(member.department)}
                    <span>{member.department}</span>
                  </div>

                  <h3 className="text-xl font-bold text-[#F8FAFC] tracking-tight group-hover:text-[#00C8FF] transition-colors">
                    {member.name}
                  </h3>

                  <p className="mt-1.5 text-sm font-semibold text-[#00C8FF]">
                    {member.role}
                  </p>

                  <p className="mt-3 text-xs sm:text-sm text-[#AAB7C8] leading-relaxed">
                    {member.summary}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ========================================================
          CONTACT CTA
         ======================================================== */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <ContactCTA
          title="Work Directly With Our Engineering & Growth Team"
          subtitle="Have a custom software, ERP, website, or digital marketing project in mind? Connect with our team to get started."
        />
      </div>
    </div>
  );
};
