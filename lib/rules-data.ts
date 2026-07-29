export type RuleEntry = {
  id: string;
  title: string;
  body: string;
};

export type RuleCategory = {
  id: string;
  label: string;
  entries: RuleEntry[];
};

export const ruleCategories: RuleCategory[] = [
  {
    id: "conduct",
    label: "Community Conduct",
    entries: [
      {
        id: "conduct-01",
        title: "Zero tolerance for OOC harassment",
        body:
          "Out-of-character harassment, hate speech, or targeted abuse toward another player results in an immediate review by staff and may lead to a permanent removal from the city.",
      },
      {
        id: "conduct-02",
        title: "Metagaming is a bannable offense",
        body:
          "Using information your character has no in-world way of knowing — from Discord, streams, or other players — to influence a scene is strictly forbidden.",
      },
      {
        id: "conduct-03",
        title: "Powergaming",
        body:
          "Forcing outcomes on another player without giving them a fair chance to react (unavoidable restraints, scripted results, or god-mode driving) breaks immersion and is not allowed.",
      },
    ],
  },
  {
    id: "roleplay",
    label: "Roleplay Standards",
    entries: [
      {
        id: "rp-01",
        title: "Value your character's life",
        body:
          "Characters should react to danger the way a real person would. Fear roleplay is expected in hostage and high-risk situations.",
      },
      {
        id: "rp-02",
        title: "New Life Rule",
        body:
          "After being revived from a critical injury, your character retains no memory of the event that caused it and may not seek revenge for it.",
      },
      {
        id: "rp-03",
        title: "Combat cooldowns",
        body:
          "A minimum 30-minute cooldown applies between major violent encounters involving the same parties, allowing scenes room to breathe.",
      },
    ],
  },
  {
    id: "factions",
    label: "Faction & Business Law",
    entries: [
      {
        id: "faction-01",
        title: "Faction caps",
        body:
          "Criminal organizations are capped at twelve active members to keep territory disputes balanced across the city.",
      },
      {
        id: "faction-02",
        title: "Business licensing",
        body:
          "Player-owned businesses must register with the City Clerk faction in-game within 72 hours of opening to remain protected under city law.",
      },
      {
        id: "faction-03",
        title: "Territory disputes",
        body:
          "Contested turf must be resolved through in-character negotiation or scheduled staff-supervised conflict, never spontaneous mass warfare.",
      },
    ],
  },
  {
    id: "lore",
    label: "City Lore",
    entries: [
      {
        id: "lore-01",
        title: "The Blackout of '19",
        body:
          "A citywide power failure eight years ago reshaped Los Angeles politics overnight, weakening the old families and opening the door for new factions to rise.",
      },
      {
        id: "lore-02",
        title: "The Harbor Accord",
        body:
          "A fragile, unofficial truce between the dockworkers' union and the city's shipping cartels keeps the Port District from erupting into open war.",
      },
      {
        id: "lore-03",
        title: "Division Street",
        body:
          "The invisible line separating Downtown's rebuilt towers from the neglected blocks of the Eastside remains the city's most contested piece of geography.",
      },
    ],
  },
];
