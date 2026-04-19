import Tag from "@/components/Tag";
import Image from "next/image";
import figmaIcon from "@/assets/images/figma-logo.svg";
import notionIcon from "@/assets/images/notion-logo.svg";
import slackIcon from "@/assets/images/slack-logo.svg";
import relumeIcon from "@/assets/images/relume-logo.svg";
import framerIcon from "@/assets/images/framer-logo.svg";
import githubIcon from "@/assets/images/github-logo.svg";

const integrations = [
  { name: "Figma", icon: figmaIcon, description: "Figma is a collaborative interface design tool." },
  { name: "Notion", icon: notionIcon, description: "Notion is an all-in-one workspace for notes and docs." },
  { name: "Slack", icon: slackIcon, description: "Slack is a powerful team communication platform." },
  { name: "Relume", icon: relumeIcon, description: "Relume is a no-code website builder and design system." },
  { name: "Framer", icon: framerIcon, description: "Framer is a professional website prototyping tool." },
  { name: "GitHub", icon: githubIcon, description: "GitHub is the leading platform for code collaboration." },
];

export default function Integrations() {
  return (
    <section className="py-24">
      <div className="container">

        {/* 🔥 MAIN LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* ✅ LEFT SIDE */}
          <div>
            <Tag>Integrations</Tag>

            <h3 className="text-4xl md:text-6xl mt-6">
              Plays well with <span className="text-lime-400">others</span>
            </h3>

            <p className="mt-4 text-white/50 max-w-md">
              Layers seamlessly connects with your favorite tools, making it easier
              to plug into any workflow and collaborate across platforms
            </p>
          </div>

          {/* ✅ RIGHT SIDE */}
          <div className="h-[400px] lg:h-full overflow-hidden 
            [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]">

            <div className="grid grid-cols-2 gap-4 lg:gap-6">

              {integrations.map((integration) => (
                <div
                  key={integration.name}
                  className="
                   bg-neutral-900 border border-white/10 rounded-2xl
                    flex flex-col items-center text-center
                    p-6
                    min-h-[180px] lg:min-h-[220px]
                    hover:border-white/20 transition
                                "
                >
                  {/* Icon */}
                  <div className="bg-white/10 p-3 rounded-xl mb-3">
                    <Image
                      src={integration.icon}
                      alt={integration.name}
                      className="w-6 h-6"
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-sm font-semibold">
                    {integration.name}
                  </h3>

                  {/* Description */}
                  <p className="text-white/50 text-xs mt-1 max-w-[140px]">
                    {integration.description}
                  </p>
                </div>
              ))}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}