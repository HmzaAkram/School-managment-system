# Skoolms Pakistan ad: voice-over script

Video: `out/skoolms-pakistan-ad.mp4` (70 seconds, 1920×1080, no sound).

Each line below has to fit inside its scene. Start times are where the line should begin in the video. The English lines are written for a calm ad voice, about 2.3 words a second.

| # | Starts | Length | On screen | English voice-over | Urdu voice-over |
|---|---|---|---|---|---|
| 1 | 0:00 | 5.5 s | "Paper registers. Unpaid fees. Endless phone calls." | Paper registers. Unpaid fees. Endless phone calls. Every month, the same story. | رجسٹر، بقایا فیسیں، اور نہ ختم ہونے والی فون کالز۔ ہر مہینے وہی کہانی۔ |
| 2 | 0:05.5 | 7.5 s | "Sound familiar?" + 3 problem cards | Chasing defaulters by hand. Parents who hear about absences too late. And software the staff never use. | ڈیفالٹرز کے پیچھے خود بھاگنا، والدین کو بچے کی غیر حاضری کا دیر سے پتا چلنا، اور ایسا سافٹ ویئر جو اسٹاف کبھی استعمال ہی نہیں کرتا۔ |
| 3 | 0:13 | 5 s | Skoolms logo | Meet Skoolms: school management that works on WhatsApp. | پیش ہے اسکولمز: اسکول مینجمنٹ جو واٹس ایپ پر چلتا ہے۔ |
| 4 | 0:18 | 13 s | Fee reminders: Parent Alerts page, Urdu message on the phone | See every family with overdue fees, and exactly how much. One tap opens a polite reminder in WhatsApp: Urdu, Roman Urdu or English. And Skoolms remembers who was reminded. | ایک نظر میں دیکھیں کس کی فیس باقی ہے اور کتنی۔ ایک ٹیپ پر واٹس ایپ میں شائستہ یاد دہانی تیار، اردو، رومن اردو یا انگریزی میں۔ اور اسکولمز یاد رکھتا ہے کہ کس کو یاد دہانی بھیجی جا چکی ہے۔ |
| 5 | 0:31 | 11 s | Absence alerts: attendance → Tell parents → phone | Mark attendance, then tap Tell parents. Every absent child's family gets a message the same morning, with the parent's number already filled in. | حاضری لگائیں، پھر ٹیل پیرنٹس دبائیں۔ ہر غیر حاضر بچے کے والدین کو اسی صبح پیغام مل جاتا ہے، اور نمبر پہلے سے درج ہوتا ہے۔ |
| 6 | 0:42 | 12 s | Dashboard, fee invoices, exams, student records | And everything else your school runs on: a live dashboard, monthly fee invoices, exams and results, and complete student records. | اور وہ سب کچھ جس پر آپ کا اسکول چلتا ہے: لائیو ڈیش بورڈ، ماہانہ فیس انوائس، امتحانات اور نتائج، اور طلبہ کا مکمل ریکارڈ۔ |
| 7 | 0:54 | 7 s | "Parents don't need an app." | Parents don't need an app or a password. If they have WhatsApp, they're connected. | والدین کو کسی ایپ یا پاس ورڈ کی ضرورت نہیں۔ واٹس ایپ ہے، تو وہ جڑے ہوئے ہیں۔ |
| 8 | 1:01 | 9 s | "Book a free demo" + WhatsApp number | Skoolms. Less chasing, more teaching. Book your free demo today, on WhatsApp. | اسکولمز۔ پیچھا کم، پڑھائی زیادہ۔ آج ہی واٹس ایپ پر اپنا مفت ڈیمو بک کریں۔ |

## Making the voice in ElevenLabs

1. Generate **one clip per line** (8 clips), not one long clip. That way each line can start exactly at its time.
2. For Urdu, choose the newest model in the model list. Older models don't handle Urdu well. Listen to line 1 first before doing the rest.
3. Settings that suit an ad: Stability around 45–55, Similarity around 75, Style low (0–20). Pick a warm, confident voice.
4. If "Skoolms" is said wrongly, type it the way it should sound (for example "School-ems") in the voice-over text only.

## Putting it together (CapCut or any editor)

1. Import `skoolms-pakistan-ad.mp4`.
2. Put each voice clip at its start time from the table.
3. Add the background music under everything. Keep it quiet (about 15–20% volume) while the voice is talking, and let it fade out over the last 2 seconds.
4. Use royalty-free music you're allowed to use in ads, for example from the YouTube Audio Library, Pixabay Music or Uppbeat. Facebook and Instagram mute or block ads that use popular film songs.

**If a clip is longer than its scene:** tell me how long each clip is and I'll stretch those scenes to match, then re-render. Urdu usually runs about 20% longer than English, so lines 4 and 5 are the most likely to need it.

**Optional (no editor needed):** combine the voice clips into one file, name it `pk-voiceover.mp3` and put it in `video/public/audio/`. Name the music `music.mp3` and put it in the same folder. Then run `npm run render:pk` and the video comes out with the voice mixed in and the music quietly underneath.
