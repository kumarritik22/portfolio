import { RiGithubFill, RiLinkedinBoxFill, RiTwitterXFill } from "@remixicon/react";

const ICON_MAP = {
    github: RiGithubFill,
    linkedin: RiLinkedinBoxFill,
    x: RiTwitterXFill,
};

const SocialIcons = ({ name, className = "w-4 h-4" }) => {

    const Icon = ICON_MAP[name];

    if (!Icon) {
        return null;
    }

  return <Icon className={className} aria-hidden="true" />
}

export default SocialIcons
