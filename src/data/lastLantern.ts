import type { Chapter } from '../types/content'

export const lastLanternChapters: Chapter[] = [
  {
    id: 'ch1',
    number: 1,
    title: 'The Empty Street',
    summary: 'Elias receives his final delivery and finds Asterfall darker than he has ever seen it.',
    sections: [
      {
        id: 'ch1-s1',
        paragraphs: [
          'The message came at dusk, the way the important ones always did. Elias turned it over twice before he opened it, the way he always did, as if a second glance might change what was written inside.',
          'One lantern. One address. One instruction, underlined twice: Before midnight, or not at all.',
          'He had carried stranger things across Asterfall — sealed letters, a caged finch, a groom’s ring wrapped in three layers of cloth — but never anything that felt this heavy for something so small. The lantern sat cold and unlit in his satchel, and he could not have said why that troubled him, except that every other lantern in the city had gone dark weeks ago, one street at a time, and no one had found a single flame among the ashes.',
        ],
      },
      {
        id: 'ch1-s2',
        paragraphs: [
          'The eastern quarter was the worst of it. Elias counted the dead lamp posts as he passed — twelve, thirteen, fourteen — their glass hoods empty as eye sockets. Somewhere behind a shuttered window, a child was crying, and no one came to comfort her.',
          'He had walked this street a hundred times with a hundred deliveries. Tonight it felt like a street that did not want to be walked.',
        ],
        interactiveMoment: {
          id: 'ch1-moment',
          type: 'exploration',
          title: 'Search the Empty Street',
          instructions: 'Click through the abandoned stalls and doorways to see if anyone left a sign of what happened here.',
          prompt: 'Something about the silence made Elias stop and look closer.',
          completionText:
            'Behind an overturned cart, Elias found a scrap of oiled paper — a torn map of the old tower district, one corner burned black. Someone else had come this way recently, and in a hurry.',
        },
      },
      {
        id: 'ch1-s3',
        paragraphs: [
          'He folded the map scrap into his coat and kept walking, faster now. Whatever was happening to Asterfall’s lights, it had a shape to it — a direction, an intention. The tower stood at the end of that direction, and so, apparently, did he.',
        ],
      },
    ],
  },
  {
    id: 'ch2',
    number: 2,
    title: 'The Sealed Symbols',
    summary: 'A locked gate at the tower’s edge asks Elias to prove he understands what he is carrying.',
    sections: [
      {
        id: 'ch2-s1',
        paragraphs: [
          'The outer gate of the tower district had not been opened in years — that much was obvious from the ivy grown thick through its bars. But someone had cleared a section of it recently, and beneath the ivy, carved directly into the stone, Elias found three symbols he did not recognize: a spiral, a broken circle, and a shape like a flame bent sideways in wind.',
          'Beneath them, worn almost smooth by weather, a single line of old script: Light remembers its shape. Show it the order it has forgotten.',
        ],
        interactiveMoment: {
          id: 'ch2-moment',
          type: 'puzzle',
          title: 'Solve the Symbol Puzzle',
          instructions: 'Arrange the three carved symbols into the order a flame moves — from spark, to shape, to smoke.',
          prompt: 'The gate would not move until the symbols were set right.',
          completionText:
            'The moment the symbols clicked into place, the lantern in Elias’s satchel gave off the faintest warmth — the first sign of life it had shown since he’d received it. The gate groaned open on its own.',
        },
      },
      {
        id: 'ch2-s2',
        paragraphs: [
          'Elias stepped through before he could think better of it. Beyond the gate, the tower district was darker still, but the lantern’s new warmth sat against his ribs like a second, steadier heartbeat.',
        ],
      },
    ],
  },
  {
    id: 'ch3',
    number: 3,
    title: "The Watchman's Corridor",
    summary: 'Two guards patrol the only path forward, and Elias cannot explain why he is here.',
    sections: [
      {
        id: 'ch3-s1',
        paragraphs: [
          'Voices, ahead. Elias flattened himself against the corridor wall and listened. Two watchmen, unhurried, pacing a slow loop between the archway and the stair — the only way through to the tower’s base.',
          'He had no letter of passage for this. No explanation that would sound like anything other than what it was: a boy, alone, carrying the last lit thing in a city that had lost its light.',
        ],
        interactiveMoment: {
          id: 'ch3-moment',
          type: 'stealth',
          title: 'Get Past the Watchmen',
          instructions: 'Time your movement between the guards’ patrol and slip through to the stairwell unseen.',
          prompt: 'The corridor was narrow. The guards were not.',
          completionText:
            'Elias slipped past on the guards’ turn and pressed himself into the stairwell shadow, heart hammering. Their footsteps carried on, unbroken, into the corridor behind him.',
        },
      },
      {
        id: 'ch3-s2',
        paragraphs: [
          'The stair spiraled up into darkness. Somewhere above, he thought he could hear something that was almost, but not quite, wind.',
        ],
      },
    ],
  },
  {
    id: 'ch4',
    number: 4,
    title: 'The Tower Gate',
    summary: 'The tower’s final door is guarded by two figures who have no intention of letting the light through.',
    sections: [
      {
        id: 'ch4-s1',
        paragraphs: [
          'At the top of the stair stood the tower’s inner gate, and before it, two more guards — these ones alert, already turning toward the sound of his approach. There would be no slipping past this pair.',
          'One of them drew a blade, unhurried, almost bored, as though this had happened before and would happen again.',
          '"Turn back," the other said. "Whatever you’re carrying, it isn’t worth what’s about to happen to you."',
        ],
        interactiveMoment: {
          id: 'ch4-moment',
          type: 'combat',
          title: 'Fight the Guards',
          instructions: 'Move, strike, and dodge to get past the guards standing between you and the gate.',
          prompt: 'The guards drew their swords, and Elias had nowhere left to retreat.',
          completionText:
            'Elias lowered his arm, breathing hard. The corridor was finally silent. Ahead of him, the inner gate stood open — someone, at some point, had stopped locking it from the inside.',
        },
      },
      {
        id: 'ch4-s2',
        paragraphs: [
          'Beyond the gate, the tower’s final stair climbed into a chamber lit — impossibly, after everything — by a single, faint glow.',
        ],
      },
    ],
  },
  {
    id: 'ch5',
    number: 5,
    title: 'The Last Lantern',
    summary: 'At the top of the tower, Elias learns what his delivery was really for.',
    sections: [
      {
        id: 'ch5-s1',
        paragraphs: [
          'The chamber at the top of the tower held one thing: an iron stand, empty, waiting, shaped exactly for the lantern in his satchel. Around its base, in the same old script from the gate below, one final line: Every city keeps one flame in reserve. Someone must choose to spend it.',
          'Elias understood, then, what the lantern was, and what would happen to it once he set it down.',
        ],
        interactiveMoment: {
          id: 'ch5-moment',
          type: 'choice',
          title: 'Light the Tower',
          instructions: 'Decide how Elias sets the lantern in the stand — and what he says to the city as he does it.',
          prompt: 'The stand was empty. The choice, entirely, was his.',
          options: [
            'Light it quietly, and let the flame speak for itself.',
            'Hold it high, so every street can see it catch.',
          ],
          completionText:
            'The lantern caught, all at once, brighter than any flame Elias had ever carried — and through the tower’s high window, he watched it answered, one dark street at a time, by lights he thought Asterfall had lost for good.',
        },
      },
      {
        id: 'ch5-s2',
        paragraphs: [
          'He stayed at the window until the last of the streetlamps below flickered back to life, and only then did he let himself sit down, delivery complete, exactly as instructed: before midnight, or not at all.',
          'Somewhere below, the city was waking up to its own light again. Elias decided that was a good enough reason to be tired.',
          'THE END',
        ],
      },
    ],
  },
]
