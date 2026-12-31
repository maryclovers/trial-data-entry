# Trial Data Entry System

**The nurse types 98.6.**

**[Try it](https://maryclovers.github.io/trial-entry/)**

The box is in Celsius. If nothing says so, that patient is on record as boiled, and somebody finds it eight months later.

So this is somewhere for a nurse to type in what happens at each visit of a trial. I took a real trial plan, an Alzheimer's patch study called H2Q-MC-LZZT that is public, and turned it into forms. 14 visits, 32 forms and 64 checks. The patients on the page are made up.

Each check does one of four things. It refuses to save, it saves and asks you to look, it tells you the plan wants something done now, or it says this person cannot join. And each one says which line of the plan it came from. 23 of them did not come from the plan at all, they are mine, and it says that too.

If you change something you already saved it asks why. The old number stays, with who changed it and when. You cannot rub anything out.

## Then I tried it on the real trial

The results of that trial are public as well. So I put the blood pressures, pulses and temperatures of all 254 patients through it, 2,342 forms.

**397 sets of readings had nowhere to go.** The table of visits in the plan jumps from visit 5 to visit 7, and I built exactly what the table said. In the real trial there was a visit 6, and another one after visit 3, for a second heart monitor. I would have found that out on the day the first patient turned up for it. It has a "change the plan" step now that adds the visits and leaves everything already saved where it was.

**1 in 10 forms asked about dizziness.** My check goes off if the top number drops by 20 when they stand up, which is common at that age. 238 questions like that and a nurse stops reading them. I left it in so you can see it, and in a real trial I would ask the doctors what number is worth stopping for.

I also had no form for why somebody stopped. The table does not mention one, and the real trial had it, so I put it in.

None of the real forms were refused, but that data had already been cleaned before it was made public, so I would not read much into it.

## REDCap

Hospitals and universities use something called REDCap for this, so `redcap/` has the same forms in the shape it loads. I do not have a login, so nobody has loaded it yet. What I can say is that it passes the rules I could check, the names, the types and the columns. It also only holds simple limits. The checks that compare two boxes would have to be typed in there by hand.

## Run it

Open `index.html`. To run the 74 tests or build the REDCap files again you need Node.

```
node --test tests/*.test.js
node build_files.js
python3 real_data.py path/to/the/pilot/data
```

`study.js` is the plan and `checks.js` is the checks. If the plan changes, those are the two to open. [guide.md](guide.md) is for the nurse and [plan_to_forms.md](plan_to_forms.md) links every form and check back to the plan.

## What it does not do

- It keeps nothing. Close the page and it is gone, because it is for showing and not for real patients.
- There are no logins, so the history says "You". A real one needs to know exactly who.
- It asks for the total of the memory and behaviour scores, where the real trial typed in every question.

The plan and the data are from the [CDISC pilot project](https://github.com/cdisc-org/sdtm-adam-pilot-project).
