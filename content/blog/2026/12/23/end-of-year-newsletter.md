---
title: OpenAPI Initiative Newsletter – December 2026
date: '2026-12-23'
author: sensiblewood
category: blog
tags:
  - api
  - arazzo
  - conference
  - openapi
  - overlay
permalink: /blog/2026/12/23/end-of-year-newsletter
---

As we end 2026, we are excited to bring all the latest specification, events, and community news
across the OpenAPI, Arazzo, and Overlay specifications and the wider community.

### Headline Goals for 2027

2027 promises to be a headline year for the OpenAPI Initiative as we focus on ensuring our
specifications are as compatible as possible with AI and agentic use cases. Our goal in the coming
year is for OpenAPI Initiative specifications to become _the **trusted contract layer** that humans
and agents rely on_.

To get there, the Initiative will focus on three areas. **Advocacy** means showcasing what our
specifications make possible and why they matter, sharing more regular updates on our work in
progress, and growing our reach through a new ambassador program. **Enablement** means making it
easier to adopt our specifications to solve real-world problems, through continued specification
work, case studies, and educational resources, alongside new Special Interest Groups exploring the
role of OpenAPI Initiative projects in AI and a refresh of this website with agent-readiness in
mind. Finally, **member relationships** means amplifying the voices and stories of our members,
starting with a series of member highlight webinars in the first quarter of 2027.

### OpenAPI Specification

The OpenAPI Specification team has released [v3.2.1](https://spec.openapis.org/oas/v3.2.1.html),
which includes many updates and clarifications to the specification. Examples include stating
explicitly that `explode: false` is invalid for cookie parameters, adding a formal grammar for the
Encoding Object `contentType` field (combining it with `contentMediaType` is now not recommended),
and new guidance on preserving part order in `multipart/form-data`.

Work also continues on v3.3, with the main goal to uplift security support for industry profiles
like GNAP and FAPI. In our last newsletter we discussed the role of Standardized API Features
("SAFs"), and how they will enable modularity in both the authoring of the OpenAPI Specification,
and also specializations by industry groups or subject matter experts. The work on SAFs is
solidifying into how the concept is
[expressed](https://github.com/OAI/OpenAPI-Specification/pull/5447) in the OpenAPI Specification.

The security support discussion has morphed from a GitHub Discussion to a full-blown proposal that
describes a new and separate OpenAPI Security Specification, leveraging the SAF functionality, to
provide modular and decoupled security features. The proposal is
[available](https://github.com/OAI/sig-security/pull/54) on the Security Special Interest Group
(SIG) repository, and we are looking for feedback from anyone with an opinion on how the OpenAPI
Specification should express complex security requirements.

Alongside the Security Specification proposal,
[Henry Andrews](https://www.linkedin.com/in/handrews/) created a proposal for supporting GNAP, which
will appear in v3.3, and was accepted prior to drafting the specification text. The work to create
the GNAP proposal and add support to the OpenAPI Specification was supported by the Interledger
Foundation through their Grant SDK program. If you want to learn more about GNAP in the context of a
real-world use case, take a look at
[Open Payments](https://interledger.org/blog/open-payments-cinderella-story/).

If you are interested in API security, proposing features that make use of SAFs, or contributing to
v3.3, now is the perfect time to get involved. You can join the
[#spec channel](https://open-api.slack.com/archives/C1137F8HF) on Slack, check out our
[GitHub Discussions](https://github.com/OAI/OpenAPI-Specification/discussions) and
[Issues](https://github.com/OAI/OpenAPI-Specification/issues), or join our weekly TDC call every
Thursday at 12:00pm US Eastern (17:00 UTC). You can join the
[TDC meeting](https://zoom-lfx.platform.linuxfoundation.org/meeting/92028872923?password=9ddcd542-4f5b-484a-a254-e00d8a8b15d8)
directly or find it on our [calendar](/get-involved/about).

### Arazzo Specification

The Arazzo Specification published v1.1.0 in 2026, with headline features including AsyncAPI support
(meaning support for workflows spanning both synchronous and asynchronous APIs), chained workflow
execution for composing common patterns like token refresh, the new Selector Object for precise data
extraction using JSONPath, XPath, or JSON Pointer, and a `$self` keyword for identity-based
referencing between documents. You can find out more about everything included in this important
release in our [announcement blog post](/blog/2026/05/19/announcing-arazzo-specification-1-1).

Arazzo is now moving toward a v1.2, with a number of
[open pull requests](https://github.com/OAI/Arazzo-Specification/pulls?q=is%3Apr+state%3Aopen+base%3Av1.2-dev)
including, among others, an actor-in-the-loop
[approach](https://github.com/OAI/Arazzo-Specification/pull/568) for describing workflows where some
steps happen out of band. Actor-in-the-loop provides important scaffolding for any redirect flow,
supporting the Authorization Code flow in OAuth and by extension industry security profiles like
FAPI.

The current v1.2 scope also includes significant uplift in terms of API architecture support,
following on the heels of AsyncAPI at v1.1, with pull requests for both GraphQL and Protobuf
operation support.

If you want to get involved in shaping Arazzo v1.2, the Workflows Special Interest Group meets every
other Wednesday at 12:00pm US Eastern (17:00 UTC), and you can join the
[meeting](https://zoom-lfx.platform.linuxfoundation.org/meeting/96886360767?password=54f7f01a-87a8-4d1d-b3c0-7c2b1f1e9378)
directly or find it on our [calendar](/get-involved/about). You can also join the conversation in
the [#arazzo channel](https://open-api.slack.com/archives/C022K8VD7AP) on Slack.

### Overlay Specification

The Overlay Specification saw two minor versions in 2026, with v1.1 published in January and v1.2 in
September.

v1.2 brought a number of new features, with one of the highlights being **Reusable Actions**.
Reusable actions are defined once in a new `components` section, then referenced with `$ref`
wherever they are needed, in the same way as reusable components in an OpenAPI description. This
keeps Overlay documents shorter and easier to maintain, especially when the same complex or deeply
nested update has to be applied to many targets that can't be matched by a single JSONPath
expression. You can read more about v1.2 in this [post](/blog/2026/11/26/announcing-overlay-1-2-0)
by [Lorna Mitchell](https://www.linkedin.com/in/lornajane/), where Lorna calls out the great
contributions this year of [Vincent Biret](https://www.linkedin.com/in/vincentbiret/) to the Overlay
Specification.

Next year promises to be similarly productive, with discussion already happening on how Overlay
might evolve and the shape of what an `add` Action Object might look like. If you want to find out
more, head over to the Overlay
[GitHub Discussion](https://github.com/OAI/Overlay-Specification/discussions).

To get involved with Overlay, the Overlays Special Interest Group meets every other Tuesday at
11:00am US Eastern (16:00 UTC), and you can join the
[meeting](https://zoom-lfx.platform.linuxfoundation.org/meeting/99628896838?password=f3ff9796-d6a0-4749-b39e-93dc7eafe7cd)
directly or find it on our [calendar](/get-involved/about). The
[#overlays channel](https://open-api.slack.com/archives/C023Y5YJ474) on Slack is also a great place
to ask questions and share how you are using Overlays.

### Events News

2026 has been another busy year on the Events calendar with
[Erik Wilde](https://www.linkedin.com/in/erikwilde/) again leading our efforts to meet members of
the community and bring OpenAPI Initiative stories to life. The OpenAPI Track has appeared in San
Jose, Singapore, New York, Amsterdam, Munich, Bengaluru, London, and Paris. The focus of many
sessions was of course AI and agents, and how practitioners are building workflows that use AI and
the OpenAPI Initiative specifications together.

![Galina Tuova presenting an overview of Open Resource Discovery on stage at apidays Paris 2026](/img/uploads/2026/12/galina-tuova.webp)
_[Galina Tuova](https://www.linkedin.com/in/galina-tuova-178563157) of SAP at apidays Paris 2026_\
_"Make Your API Metadata AI-Ready and Automatically Discoverable by Agents"_

Sessions during the year included [Kin Lane](https://www.linkedin.com/in/kinlane/) presenting
[OpenAPI Extensions Are Not a Mess, They Are a Map](https://talks.apievangelist.com/2026-apidays-london-openapi/2026-apidays-london-openapi-extensions-deck.html),
an analysis of Specification Extensions found across 15,722 OpenAPI descriptions, Lorna Mitchell
sharing practical tactics for moving from OpenAPI 3.0 to 3.1 and beyond in
[OpenAPI Upgrades: The What, the Why and the How](https://noti.st/lornajane/6k352h/openapi-upgrades),
and [Anoop M D](https://www.linkedin.com/in/anoop-m-d-868099100/) (creator of Bruno) telling the
story behind [OpenCollection](https://www.youtube.com/watch?v=p5Iz3myXPxg), an open specification
for describing API collections that powers a tool used by over a million developers every month.

![Kin Lane pointing to the title slide of his talk on stage at apidays London 2026](/img/uploads/2026/12/kin-lane.webp)
_[Kin Lane](https://www.linkedin.com/in/kinlane/) of API Evangelist at apidays London 2026_\
_"OpenAPI Extensions Are Not a Mess, They Are a Map"_

2027 will be a similarly busy year, with proposed OpenAPI Track appearances in Singapore, New York,
Amsterdam, Munich, India, London, and Paris. Keep in touch at our
[Events website](https://events.openapis.org), where we'll be publishing the details of the year
ahead as they are finalized. We are also looking for more community members to act as ambassadors
for the OpenAPI Initiative in 2027, to help make the OpenAPI Track as successful as possible (more
on this below).

### Member Spotlight: Salesforce

![Salesforce logo](/img/uploads/2026/12/salesforce-member-spotlight.webp)

We recently met with [Abhinav Chadda](https://www.linkedin.com/in/abhinavchadda/) from OpenAPI
Initiative member Salesforce to find out more about the importance of OpenAPI to their organization
and how OpenAPI forms the backbone of their API catalog. Abhinav gave us these insights:

_Salesforce has been an adopter of the OpenAPI Specification since it was still Swagger, starting
with an external services capability that made the Salesforce platform aware of third-party APIs
such as Jira and Workday. Even in those early days, customers went out of their way to model their
APIs to fit what Salesforce supported, a strong signal that organizations wanted spec-driven
integration to validate that APIs work as advertised and to eliminate boilerplate code. That
capability has since evolved into the API Catalog, a central registry that treats OpenAPI
descriptions as the metadata that describes each API, covering parameters, invocation, and guidance
on when and how to use it. The API Catalog now holds more than 20,000 APIs, spanning both external
services and Salesforce's own microservices._

_The API Catalog acts as the interchange layer that lights up platform capabilities, including Apex
(which sees more than 300 billion transactions a month), the no-code Salesforce Flow workflow
engine, Agentforce, and most recently MCP tools. Having a single, auditable definition of each API
also made it possible to launch API management and governance capabilities, replacing point-to-point
integrations that do not scale. The foundation paid off when Salesforce began working on MCP, with
time-to-market dramatically reduced because every API was already described and available in one
place. Salesforce is now investing in extracting richer, semantic insights from OpenAPI
descriptions, so that agents are not "stumbling around in the dark" when choosing the right API to
call._

_Authentication remains the biggest source of friction, with the Salesforce team estimating that
around 90% of integration problems come from getting auth right. Salesforce built its own Named
Credentials system to manage the "credential dance" at runtime, as schemes like AWS Signature
Version 4 and bespoke OAuth variations are difficult to describe today. This is exactly the kind of
real-world requirement that the work on Standardized API Features and the proposed OpenAPI Security
Specification aims to address. Salesforce is also exploring the Overlay Specification and plans to
dedicate more resources to the OpenAPI community in 2027, sharing what is working, what is not, and
how the specifications can improve._

We'll be talking more with Salesforce and bringing you other OpenAPI Initiative member stories
throughout 2027.

### Outreach

We [announced](/blog/2026/07/22/new-outreach-co-chairs-announced) our new co-chairs for Outreach
earlier in 2026, and [Pavel Kornev](https://www.linkedin.com/in/pavelkornev/) and
[Chris Wood](https://www.linkedin.com/in/sensiblewood/) are evaluating how to take Outreach at the
OpenAPI Initiative forward. One key initiative we have already completed is migrating our website to
an alternative platform, moving away from the current WordPress implementation. This move is a step
toward updating our content to highlight the great work we do and also to announce new initiatives
around supporting the community and recognizing leadership in community members.

One benefit of the migration is that community members can now make submissions to our blog through
a standard GitHub pull request. If you are interested in making a contribution, you can find out
more in our [guide](https://github.com/OAI/openapis.org#add-a-blog-post).

Looking ahead, we are launching an ambassador program at the beginning of 2027 to bring more
advocacy for OpenAPI, Arazzo, and Overlay, and to extend our presence beyond what a handful of us
can reach today. Members of the ambassador program will attend and organize local conferences and
meetups, create content, and bring fresh voices to the community, with suitable support for
ambassador activities. Applications will be open on a rolling basis throughout the year to both
experienced and newer voices in the community, so keep an eye out for more details in the new year!

As ever, we'd like to hear from you if you would like to work with us to tell your story, to feature
in the Ecosystem or Member Spotlight sections that we include in our newsletters, or get involved
with any part of developing Outreach. We'd also really like to hear from organizations, tooling
makers, or community members who have success stories to tell, so we can celebrate their successes
on the blog. The Outreach Committee meets every Monday at 12:00pm US Eastern (17:00 UTC), and you
can join the
[meeting](https://zoom-lfx.platform.linuxfoundation.org/meeting/95736535430?password=c76846a5-1b2e-4c41-9373-918271c9b2f1)
directly or find it on our [calendar](/get-involved/about). You can also get in touch on the
[Outreach channel](https://open-api.slack.com/archives/C0KM0KXU6) on Slack.

### Finally...

Thank you for reading our newsletter. As always, we welcome suggestions on how we can improve it or
bring you information that can help make the most of how you use specifications published by the
OpenAPI Initiative.

Until next time, and if you are celebrating, happy holidays! Here's to an exciting 2027!

Contributors: [Chris Wood](https://www.linkedin.com/in/sensiblewood/),
[Abhinav Chadda](https://www.linkedin.com/in/abhinavchadda/)
