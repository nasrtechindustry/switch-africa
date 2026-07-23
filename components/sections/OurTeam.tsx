"use client";

import { Carousel } from "@/components/ui/Carousel";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { VLines } from "@/components/ui/VLines";
import { TEAM } from "@/lib/site-data";
import Image from "next/image";

export function OurTeam() {
  return (
    <div id="our_team" className="our-team">
      <div
        className="our-team__section full-contain light-bg"
        style={{ backgroundImage: "url('/img/background/OurTeamBg.jpg')" }}
      >
        <VLines />
        <div className="our-team__inner contain">
          <h2 className="our-team__title title-general title-general--colors">
            Meet Our <strong>Team</strong>
          </h2>
          <p className="text-general sa-team-lead">
            The experts behind our innovation
          </p>
          <Carousel
            className="our-team__items js-our-team-slider"
            itemsPerView={1}
            breakpoints={[
              { minWidth: 640, items: 2 },
              { minWidth: 960, items: 3 },
              { minWidth: 1200, items: 4 },
            ]}
          >
            {TEAM.map((member) => (
              <div
                key={`${member.name}-${member.email}`}
                className="our-team__item"
              >
                <div className="our-team__body">
                  <div className="our-team__info">
                    <div className="our-team__img">
                      <Image
                        src={member.image}
                        alt={member.name}
                        width={320}
                        height={380}
                      />
                    </div>
                    <SocialLinks links={member.socials} />
                  </div>
                  <div className="our-team__content">
                    <div className="our-team__name">{member.name}</div>
                    <div className="our-team__place text-general">
                      {member.role}
                    </div>
                    <a
                      href={`mailto:${member.email}`}
                      className="our-team__email"
                    >
                      {member.email}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      </div>
    </div>
  );
}
