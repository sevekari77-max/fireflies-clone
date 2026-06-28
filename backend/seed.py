"""Seed the database with realistic sample data."""
from datetime import datetime, timedelta
from database import SessionLocal, engine, Base
import models

# Create all tables
Base.metadata.create_all(bind=engine)

MEETINGS_SEED = [
    {
        "title": "Q3 Sprint Planning — Engineering",
        "date": datetime.utcnow() - timedelta(days=1),
        "duration": 3720,  # 62 min
        "status": "completed",
        "preview": "Team aligned on 14 story points for the upcoming sprint. Discussed auth service refactor and mobile performance improvements.",
        "participants": ["Sarah Chen", "Marcus Johnson", "Priya Patel", "Dev Williams", "Alex Torres"],
        "summary": "The engineering team conducted a thorough sprint planning session for Q3. The team committed to 14 story points across three major initiatives: the authentication service refactor, mobile performance improvements, and the new analytics dashboard. Sarah presented the capacity report showing 20% bandwidth increase due to the new hire onboarding. The team agreed to use story mapping for the next planning cycle.",
        "topics": [
            ("Sprint Capacity Review", 0),
            ("Authentication Service Refactor", 420),
            ("Mobile Performance Goals", 1200),
            ("Analytics Dashboard MVP", 2100),
            ("Action Items & Next Steps", 3300),
        ],
        "action_items": [
            ("Marcus to complete auth service API contracts by Friday", "Marcus Johnson", False),
            ("Priya to run baseline performance benchmarks on iOS", "Priya Patel", False),
            ("Dev to set up staging environment for analytics dashboard", "Dev Williams", True),
            ("Sarah to share capacity planning doc with leadership", "Sarah Chen", False),
            ("Alex to schedule code review session for auth PR", "Alex Torres", False),
        ],
        "transcript": [
            ("Sarah Chen", 0, 28, "Alright everyone, let's get started. Today we're doing sprint planning for Q3. I want to make sure we have a clear picture of capacity before we commit to any story points."),
            ("Marcus Johnson", 30, 62, "Sounds good. I pulled the velocity report from last sprint — we averaged 12 story points. With the new hire starting next week I think we can push to 14 this time."),
            ("Priya Patel", 65, 95, "I agree with 14. I do want to flag that the mobile performance work is going to be heavier than estimated. Running profilers on production builds takes time."),
            ("Dev Williams", 98, 130, "I finished the staging environment setup yesterday so at least that's not a blocker anymore. We should be good to deploy the analytics POC by end of week."),
            ("Sarah Chen", 133, 165, "Great news Dev. Let's prioritize the auth refactor first — it's been blocking the mobile team for two sprints now. Marcus, can you own the API contract design?"),
            ("Marcus Johnson", 168, 200, "Absolutely. I'll have the OpenAPI spec drafted by Thursday. We should also get the security team to review it before we merge anything into main."),
            ("Alex Torres", 203, 240, "I can coordinate with the security team. We already have a standing meeting with them Wednesday afternoon. I'll add the auth contracts to the agenda."),
            ("Priya Patel", 243, 280, "For the mobile performance work, I want to establish a clear success metric. I'm thinking we target a 40% reduction in cold start time on both iOS and Android."),
            ("Dev Williams", 283, 315, "That's ambitious but achievable. We profiled the app last month and found that the startup sequence is doing three redundant network calls. Fixing those alone should get us 25%."),
            ("Sarah Chen", 318, 360, "Let's commit to 35% as our stretch goal then. I'll put together the capacity report and send it to the leadership team. Any blockers before we finalize the sprint board?"),
            ("Marcus Johnson", 363, 395, "No blockers from my side. I want to make sure we have a clear definition of done for the auth refactor before we start coding though."),
            ("Alex Torres", 398, 430, "Agreed. I'll set up a code review session for next Tuesday. Let's plan for two hours to go through the architecture together."),
            ("Priya Patel", 433, 460, "Works for me. I'll run the iOS performance benchmarks today and share the baseline numbers in Slack so we have a starting point."),
            ("Sarah Chen", 463, 500, "Perfect. Let's wrap up. Summary: 14 story points, auth refactor as top priority, mobile performance stretch goal at 35% cold start improvement, analytics dashboard POC by Friday."),
        ],
    },
    {
        "title": "Enterprise Sales Call — Acme Corp",
        "date": datetime.utcnow() - timedelta(days=3),
        "duration": 2700,  # 45 min
        "status": "completed",
        "preview": "Discussed Acme's data compliance requirements and integration timeline. Strong buying signals — deal expected to close by end of month.",
        "participants": ["Jordan Lee", "Acme CTO - Robert Walsh", "Acme Head of IT - Linda Park"],
        "summary": "A highly productive enterprise sales call with Acme Corporation's technical leadership. Robert Walsh and Linda Park expressed strong interest in the platform's GDPR compliance features and on-premise deployment option. Jordan presented the enterprise pricing tiers and discussed the 90-day implementation timeline. The Acme team requested a custom SOC 2 audit report and a detailed integration architecture document. Next step is a formal proposal with legal terms by next Wednesday.",
        "topics": [
            ("Company Introductions", 0),
            ("Acme's Compliance Requirements", 300),
            ("Platform Demo Highlights", 900),
            ("Pricing & Packaging", 1800),
            ("Implementation Timeline", 2200),
            ("Next Steps", 2500),
        ],
        "action_items": [
            ("Jordan to send enterprise proposal with legal terms by Wednesday", "Jordan Lee", False),
            ("Jordan to share SOC 2 Type II audit report", "Jordan Lee", False),
            ("Prepare integration architecture diagram for Acme's IT team", "Jordan Lee", False),
            ("Schedule technical deep-dive with Acme engineering team", "Jordan Lee", False),
        ],
        "transcript": [
            ("Jordan Lee", 0, 35, "Robert, Linda — thanks so much for making time today. I know you're both incredibly busy. I want to make sure we use this hour efficiently and get you the answers you need."),
            ("Robert Walsh", 38, 75, "Absolutely, Jordan. We've been evaluating three vendors and quite frankly your platform checks more boxes than the others. But we have some hard requirements around data compliance that we need to work through."),
            ("Linda Park", 78, 115, "Right. We operate in 14 countries and GDPR is non-negotiable for us. We also have a board mandate requiring all AI tooling to support on-premise deployment. That's a dealbreaker for most vendors."),
            ("Jordan Lee", 118, 155, "I completely understand and I'm glad you raised it early. We offer full on-premise deployment with our Enterprise tier. All data processing stays within your infrastructure. We have three Fortune 500 clients who use this configuration today."),
            ("Robert Walsh", 158, 195, "That's exactly what we need to hear. What about SOC 2 compliance? Our security team will require a current audit report before we can sign any agreement."),
            ("Jordan Lee", 198, 230, "We completed our SOC 2 Type II audit in February. I can send you the full report this week. I can also arrange a call with our CISO if your security team wants to go deeper."),
            ("Linda Park", 233, 270, "That would be very helpful. Let me ask about the implementation timeline. We have a hard deadline at the end of Q3 for our new compliance framework rollout."),
            ("Jordan Lee", 273, 310, "Our standard enterprise implementation is 90 days, but given your deadline we can fast-track the core compliance features in the first 30 days. I've done this for two other clients in similar situations."),
            ("Robert Walsh", 313, 350, "That's aggressive but I like it. What does pricing look like for a company our size? We have approximately 800 employees who would use the platform."),
            ("Jordan Lee", 353, 390, "For 800 seats on our Enterprise plan, you're looking at around $120 per seat annually. That includes dedicated support, the on-premise option, and unlimited API calls. I'll put a formal proposal together with all the details."),
            ("Linda Park", 393, 425, "Can we get a custom integration architecture document as well? Our IT team will need to see exactly how this integrates with our existing Salesforce and SharePoint setup."),
            ("Jordan Lee", 428, 465, "Absolutely. I'll work with our solutions engineering team on that document. We've done both Salesforce and SharePoint integrations many times. I expect a clean integration story."),
            ("Robert Walsh", 468, 500, "Excellent. I think we're aligned on the direction. Let's plan to have your proposal in hand by next Wednesday so we can review with our legal team before end of month."),
        ],
    },
    {
        "title": "Client Demo — TechStart Product Review",
        "date": datetime.utcnow() - timedelta(days=5),
        "duration": 3300,  # 55 min
        "status": "completed",
        "preview": "Walked through core product features with TechStart's team. Excellent engagement — they requested a custom pilot program for 50 users.",
        "participants": ["Emma Davis", "Client PM - Ryan Scott", "Client Designer - Aisha Mohammed"],
        "summary": "A successful product demonstration for TechStart's product and design team. Ryan and Aisha were particularly impressed by the AI-powered meeting summaries and the transcript search functionality. Aisha raised UX feedback about the mobile sidebar navigation which was noted for the product roadmap. TechStart expressed interest in a 60-day pilot program for their product team of 50 users. Emma will coordinate the pilot kickoff with a dedicated customer success manager.",
        "topics": [
            ("Product Overview", 0),
            ("AI Summary Demo", 600),
            ("Transcript Search Feature", 1200),
            ("Mobile Experience Walkthrough", 1800),
            ("Pilot Program Discussion", 2700),
        ],
        "action_items": [
            ("Emma to set up 60-day pilot account for TechStart (50 seats)", "Emma Davis", True),
            ("Assign dedicated CSM to TechStart pilot", "Emma Davis", False),
            ("Log mobile sidebar UX feedback to product roadmap", "Emma Davis", False),
            ("Send pilot onboarding checklist to Ryan Scott", "Emma Davis", False),
        ],
        "transcript": [
            ("Emma Davis", 0, 32, "Ryan, Aisha — so glad to have you both here. I'll be walking you through the platform today. Feel free to stop me at any point with questions."),
            ("Ryan Scott", 35, 65, "Looking forward to it. We've been using a competitor's tool for six months and honestly we're frustrated with how long it takes to get actionable insights from meetings."),
            ("Emma Davis", 68, 105, "That's exactly the problem we set out to solve. Let me show you the meeting library first — this is where all your recorded meetings live. You can see we auto-generate titles, durations, and participant lists."),
            ("Aisha Mohammed", 108, 140, "Oh that's nice. The card layout is really clean. Does it work on mobile as well? Our team is usually on the go."),
            ("Emma Davis", 143, 180, "Great question. Yes, fully responsive. Let me pull it up on mobile — you'll see the card layout adapts beautifully. The sidebar collapses into a slide-out drawer on smaller screens."),
            ("Ryan Scott", 183, 215, "That sidebar on mobile is a bit awkward to open. The hamburger icon is pretty small. Is that something that could be improved?"),
            ("Emma Davis", 218, 250, "Noted — I'll log that as UX feedback for our product team. Now let me show you what I think will really wow you — the AI summary panel."),
            ("Aisha Mohammed", 253, 285, "Oh wow. It automatically generates action items? And they're actually accurate? Because our current tool just pulls random sentences."),
            ("Emma Davis", 288, 325, "Exactly — our model understands context and speaker intent. Watch what happens when I click into the transcript — each segment is timestamped and searchable."),
            ("Ryan Scott", 328, 365, "The transcript search is incredible. I just typed in 'deadline' and it highlighted every mention across the entire meeting. This would save us hours every week."),
            ("Emma Davis", 368, 400, "And you can click any timestamp to jump directly to that point in the recording. It makes reviewing meetings 10x faster."),
            ("Aisha Mohammed", 403, 435, "I love this. Can we do a pilot? Our product team has 50 people and I'd love to get their feedback after a month or two of real usage."),
            ("Emma Davis", 438, 475, "I was hoping you'd ask that. I'd love to set up a 60-day pilot for your team. We'll assign you a dedicated customer success manager and do a kickoff session next week."),
            ("Ryan Scott", 478, 510, "That sounds perfect. Send us the pilot details and we'll get sign-off from our CTO today."),
        ],
    },
    {
        "title": "Product Roadmap Review — H2 2024",
        "date": datetime.utcnow() - timedelta(days=8),
        "duration": 5400,  # 90 min
        "status": "completed",
        "preview": "Reviewed H2 product priorities. AI features, API platform, and mobile native app identified as the three pillars. Cutbacks on three lower-priority features.",
        "participants": ["Taylor Kim", "James Rivera", "Sophia Nguyen", "Chris Patel", "Lisa Chang"],
        "summary": "The product leadership team conducted a comprehensive H2 roadmap review. Three strategic pillars were identified: AI feature expansion (meeting intelligence, action item tracking), an open API platform for third-party integrations, and a native mobile application for iOS and Android. The team made the difficult decision to postpone the enterprise reporting dashboard, podcast export feature, and browser extension to focus engineering resources. Taylor presented market analysis showing 34% of churned users cited mobile experience as the primary reason.",
        "topics": [
            ("H1 Retrospective", 0),
            ("Market Research Findings", 600),
            ("AI Features Pillar", 1500),
            ("API Platform Pillar", 2700),
            ("Mobile Native App Pillar", 3600),
            ("Features to Deprioritize", 4500),
            ("Resource Allocation", 5000),
        ],
        "action_items": [
            ("Taylor to publish updated roadmap in Notion by Monday", "Taylor Kim", True),
            ("James to kick off API platform scoping with engineering", "James Rivera", False),
            ("Sophia to finalize mobile app wireframes for stakeholder review", "Sophia Nguyen", False),
            ("Chris to communicate roadmap changes to enterprise customers", "Chris Patel", False),
            ("Lisa to update Q3 OKRs to reflect new priorities", "Lisa Chang", False),
            ("Taylor to schedule monthly roadmap sync with leadership", "Taylor Kim", False),
        ],
        "transcript": [
            ("Taylor Kim", 0, 40, "Welcome everyone to our H2 roadmap review. I know this is a long session but it's critical that we align before we start committing engineering resources. Let's start with a quick H1 retrospective."),
            ("James Rivera", 43, 85, "H1 was strong. We shipped the AI summary feature two weeks ahead of schedule, and it's now our highest-rated feature with a 4.8 satisfaction score. The API waitlist has 340 companies on it — that's a clear market signal."),
            ("Sophia Nguyen", 88, 125, "The mobile experience continues to be our biggest pain point. I reviewed the churn data and 34% of churned users in H1 cited mobile as the primary reason. We can't keep kicking this down the road."),
            ("Taylor Kim", 128, 165, "I agree completely. That's why mobile is one of our three H2 pillars. Before we get into pillars, Chris — can you summarize what we're hearing from enterprise customers?"),
            ("Chris Patel", 168, 210, "Enterprise customers want two things above everything else: better action item tracking that integrates with their existing task managers, and an open API so they can build custom workflows. The API ask comes up in literally every enterprise renewal conversation."),
            ("Lisa Chang", 213, 250, "That aligns with our H2 OKR framework. I drafted three strategic pillars based on all the customer research: AI features, API platform, and mobile native app. Taylor, do you want to take us through each one?"),
            ("Taylor Kim", 253, 300, "Yes. Let's start with AI features. The big bets here are contextual meeting intelligence — going beyond just summaries to actually understanding relationships between meetings and projects — and smart action item tracking that learns from past behavior."),
            ("James Rivera", 303, 345, "The engineering estimate for contextual intelligence is 16 weeks of work. It's a significant investment but the retention impact could be massive. We ran a survey and 78% of users said they'd increase their plan if we delivered this."),
            ("Sophia Nguyen", 348, 390, "For mobile, I want to be clear that we're building a true native app, not a wrapper. Users can tell the difference and they'll call it out. I've got wireframes ready for the stakeholder review next week."),
            ("Taylor Kim", 393, 435, "Perfect. For API platform — James, what's the scope you're thinking?"),
            ("James Rivera", 438, 480, "We'd start with read access to meetings, transcripts, and summaries, then add webhook support for real-time events. The 340 companies on the waitlist have already told us what they want to build."),
            ("Chris Patel", 483, 525, "I want to flag that we need to communicate the deprioritized features carefully. Enterprise customers were expecting the reporting dashboard in Q3."),
            ("Taylor Kim", 528, 570, "Fair point. Chris, can you personally reach out to affected enterprise accounts and explain the strategic shift? We should be transparent about the mobile data and show them the roadmap."),
            ("Lisa Chang", 573, 610, "I'll update the Q3 OKRs to reflect these three pillars. We should also set up a monthly roadmap sync so we can adjust as we learn."),
        ],
    },
    {
        "title": "Senior Engineer Hiring Interview — Backend Role",
        "date": datetime.utcnow() - timedelta(days=10),
        "duration": 3600,  # 60 min
        "status": "completed",
        "preview": "Technical interview with strong candidate for senior backend role. Excellent distributed systems knowledge. Minor gaps in front-end awareness. Recommend advancing to final round.",
        "participants": ["Hiring Manager - Natalie Brooks", "Tech Lead - Omar Hassan", "Candidate - David Park"],
        "summary": "A strong technical interview with David Park for the Senior Backend Engineer role. David demonstrated exceptional knowledge of distributed systems, specifically around consensus algorithms and eventual consistency patterns. He solved the system design question elegantly, proposing a multi-region active-active architecture with conflict resolution. Natalie and Omar both noted that David's communication skills are excellent and his cross-functional experience is a differentiator. The panel recommends advancing to the final round with the VP of Engineering.",
        "topics": [
            ("Candidate Introduction & Background", 0),
            ("Technical Experience Deep Dive", 600),
            ("System Design Question", 1500),
            ("Architecture Discussion", 2400),
            ("Culture & Team Fit Questions", 3000),
            ("Candidate Q&A", 3300),
        ],
        "action_items": [
            ("Natalie to send final round invite to David Park by tomorrow", "Natalie Brooks", True),
            ("Omar to prepare advanced distributed systems question for final round", "Omar Hassan", False),
            ("Natalie to collect written feedback from all interviewers", "Natalie Brooks", False),
            ("Schedule final round with VP of Engineering for next week", "Natalie Brooks", False),
        ],
        "transcript": [
            ("Natalie Brooks", 0, 35, "David, welcome! Thanks for coming in today. I'm Natalie, I lead the backend team. Omar is our tech lead and will be conducting the technical portion. How are you doing today?"),
            ("David Park", 38, 70, "I'm doing well, thank you. I've been really excited about this opportunity — I've been following the company's engineering blog for about a year and the work on distributed state management is fascinating to me."),
            ("Omar Hassan", 73, 110, "That's great to hear — we do publish quite a bit. Tell me about your background. Your resume mentions five years at a distributed systems shop. What were you working on specifically?"),
            ("David Park", 113, 155, "I spent three years building a globally distributed event streaming platform that handled about 2 million events per second at peak. The interesting problems were around ordering guarantees across regions and handling network partitions gracefully."),
            ("Omar Hassan", 158, 195, "That's impressive scale. How did you handle the ordering guarantees specifically? That's a notoriously hard problem."),
            ("David Park", 198, 240, "We implemented a hybrid logical clock approach combined with a causality tracking mechanism. Every event got a Lamport timestamp plus a vector clock segment for the producer. On the consumer side we'd buffer and reorder within a configurable window."),
            ("Natalie Brooks", 243, 275, "Very interesting. Let's move to the system design portion. Omar, do you want to present the problem?"),
            ("Omar Hassan", 278, 320, "Sure. David, we want you to design a distributed meeting intelligence platform that needs to handle real-time transcription from millions of concurrent meetings and make that data queryable within five seconds of utterance."),
            ("David Park", 323, 380, "Okay, let me think through this out loud. At millions of concurrent meetings we're talking about a massive ingestion problem first. I'd start with a multi-region active-active architecture, probably three primary regions to cover global latency requirements."),
            ("David Park", 383, 450, "For real-time transcription, I'd use a stream processing approach — Kafka at the edge for ingestion, then worker pools that call transcription models and push results to a write-optimized store. The five-second SLA means we need a very shallow pipeline."),
            ("Omar Hassan", 453, 490, "How would you handle conflicts in a multi-region active-active setup? If two regions both accept writes for the same meeting segment, how do you reconcile?"),
            ("David Park", 493, 540, "I'd use a last-write-wins approach for most data since transcript segments are append-only by nature. For metadata updates like meeting titles that could genuinely conflict, I'd use a CRDT — probably a grow-only counter for versioning with a comparison function."),
            ("Natalie Brooks", 543, 580, "Excellent approach. Let's shift to culture questions. What kind of engineering environment do you thrive in?"),
            ("David Park", 583, 620, "I do my best work when there's strong ownership culture — where I can go deep on a problem and make architectural decisions without needing approval at every step. I also love mentoring junior engineers; it keeps me sharp."),
        ],
    },
    {
        "title": "Design System Workshop — Component Library",
        "date": datetime.utcnow() - timedelta(days=14),
        "duration": 2400,  # 40 min
        "status": "completed",
        "preview": "Finalized design token structure and component naming conventions. Team agreed on Figma-to-code pipeline using Style Dictionary.",
        "participants": ["Design Lead - Maya Rossi", "Frontend Dev - Jake Thompson", "Product Designer - Nina Okafor"],
        "summary": "A productive workshop to align the design and engineering teams on the company's new design system architecture. The team finalized a semantic token naming convention using a three-tier hierarchy: global, semantic, and component-level tokens. Jake proposed integrating Style Dictionary for automated token export from Figma to TypeScript constants, which the team enthusiastically adopted. Nina will lead the Figma variable migration over the next two sprints. The team committed to a component-first approach with all new UI built from the design system.",
        "topics": [
            ("Design Token Architecture", 0),
            ("Naming Convention Decision", 600),
            ("Figma-to-Code Pipeline", 1200),
            ("Component Inventory Review", 1800),
            ("Migration Plan", 2100),
        ],
        "action_items": [
            ("Jake to set up Style Dictionary configuration in the monorepo", "Jake Thompson", True),
            ("Nina to migrate Figma styles to variable-based tokens in two sprints", "Nina Okafor", False),
            ("Maya to document token naming convention in Notion", "Maya Rossi", True),
            ("Jake to build button component using new token system as proof of concept", "Jake Thompson", False),
            ("Schedule design system office hours every Thursday", "Maya Rossi", False),
        ],
        "transcript": [
            ("Maya Rossi", 0, 38, "Thanks everyone for blocking this time. The goal today is to leave with a clear decision on our token architecture and a migration plan. I know we've been going back and forth on this for two weeks."),
            ("Jake Thompson", 41, 78, "I did some research this week and I want to make a strong recommendation for Style Dictionary. It lets us define tokens in JSON and auto-export to TypeScript, CSS variables, and even iOS and Android formats."),
            ("Nina Okafor", 81, 115, "I've been using Figma Variables in the new beta and they integrate beautifully with Style Dictionary. We could have a true single source of truth in Figma and just sync from there."),
            ("Maya Rossi", 118, 155, "That would be a huge improvement over what we have now. Walk me through the naming convention you're proposing, Jake."),
            ("Jake Thompson", 158, 200, "Three tiers. Global tokens are the raw values — color-blue-500, spacing-4, radius-sm. Semantic tokens give meaning — color-action-primary, color-feedback-error. Component tokens are the most specific — button-background-primary, input-border-default."),
            ("Nina Okafor", 203, 240, "I love this. It maps exactly to how I think about design decisions. The semantic layer is what gives the system its power — you can retheme the whole product by just changing the semantic tokens."),
            ("Maya Rossi", 243, 280, "Agreed. Let's make this official. Jake, can you get Style Dictionary set up in the monorepo this sprint? Nina, can you lead the Figma variable migration?"),
            ("Jake Thompson", 283, 315, "Absolutely. I'll also build the button component using the new token system as a proof of concept so everyone can see how it works in practice."),
            ("Nina Okafor", 318, 355, "I'll need two sprints for the full Figma migration — there are about 400 styles to convert. But I can have the color tokens done in the first sprint as a quick win."),
            ("Maya Rossi", 358, 395, "Perfect. Let's also set up weekly office hours so the rest of the product team can get up to speed. How about every Thursday at 2pm?"),
            ("Jake Thompson", 398, 420, "Works for me. I'll send the calendar invite."),
        ],
    },
]


def seed():
    db = SessionLocal()
    try:
        existing = db.query(models.Meeting).count()
        if existing > 0:
            print("Database already seeded. Skipping.")
            return

        for data in MEETINGS_SEED:
            meeting = models.Meeting(
                title=data["title"],
                date=data["date"],
                duration=data["duration"],
                status=data["status"],
                preview=data["preview"],
            )
            db.add(meeting)
            db.flush()

            colors = ["#6366f1", "#0ea5e9", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"]
            for p_name in data["participants"]:
                existing_p = db.query(models.Participant).filter(
                    models.Participant.name == p_name
                ).first()
                if not existing_p:
                    color = colors[hash(p_name) % len(colors)]
                    participant = models.Participant(name=p_name, avatar_color=color)
                    db.add(participant)
                    db.flush()
                else:
                    participant = existing_p
                meeting.participants.append(participant)

            for i, seg in enumerate(data["transcript"]):
                speaker, start, end, text = seg
                segment = models.TranscriptSegment(
                    meeting_id=meeting.id,
                    speaker_name=speaker,
                    start_time=float(start),
                    end_time=float(end),
                    text=text,
                    sequence=i,
                )
                db.add(segment)

            summary = models.Summary(
                meeting_id=meeting.id,
                content=data["summary"],
            )
            db.add(summary)

            for i, (title, start_time) in enumerate(data["topics"]):
                topic = models.Topic(
                    meeting_id=meeting.id,
                    title=title,
                    start_time=float(start_time),
                    sequence=i,
                )
                db.add(topic)

            for ai_text, assignee, completed in data["action_items"]:
                action_item = models.ActionItem(
                    meeting_id=meeting.id,
                    text=ai_text,
                    assignee=assignee,
                    completed=completed,
                )
                db.add(action_item)

        db.commit()
        print(f"Successfully seeded {len(MEETINGS_SEED)} meetings.")
    except Exception as e:
        db.rollback()
        print(f"Error seeding database: {e}")
        raise
    finally:
        db.close()


if __name__ == "__main__":
    seed()
