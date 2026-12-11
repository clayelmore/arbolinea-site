---
type: reference
id: CS-00
title: Cornerstone boilerplates, master file
kind: Reference (Cornerstone)
system: Cornerstone OnDemand
version: 0.3 boilerplate
review-by: 2027-06-10
---

# Cornerstone boilerplates, master file

This file lists every Cornerstone boilerplate in the set, what each one covers, where each came from, and how to adapt the set for an organization.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

A boilerplate is a generic, reusable administrator job aid for one task in Cornerstone OnDemand. Each one keeps the product's screens, menu paths, field names, settings, and the order of steps, and leaves out everything that belonged to any one organization. A learning team that runs Cornerstone copies the files it needs, fills in the placeholders, states its own defaults where a file marks one, and publishes the result as its own work instruction.

## Who uses this

- LMS administrator (learning management system administrator), for the catalog, learner, and organization tasks.
- Catalog owner and course owner, for the tasks that decide what a learning object is and who can see it.
- Learner support desk, for the learner-facing guides.
- Learning team lead, to decide which files the organization adopts and which defaults to set.

## How the set is organized

The set has 50 files in four groups. Ids run CS-01 to CS-50. Groups A to C were written from an organization's former administrator job aids, with everything organization-specific removed. Group D was written from Cornerstone's public help documentation, checked on 2026-12-10, and each of those files lists the help pages it used under Sources. Groups A to C were then audited against the same help on 2026-12-10: menu paths, permissions, field names, options, and limits were corrected in place, and each of those files now carries a Currency check section that lists what changed and what could not be verified, and a Sources section listing the help pages used. Content standards are stated as SCORM 1.2, SCORM 2004, AICC, and xAPI wherever a file names them. Each file has the same shape: a one-sentence purpose, the boilerplate note, Purpose, Who uses this, Before you start, Steps, Checks, a table of the placeholders it uses, and the related boilerplates. A reference or a standard uses the headings that fit it.

| Group | Ids | What it holds |
|---|---|---|
| A. Catalog items and content | CS-01 to CS-22, CS-40 to CS-42 | Creating, configuring, linking, and retiring every learning object type: online classes, materials, videos, events and sessions, locations, curricula, subscriptions and their upkeep, tests and questions, certifications, proctored exams and the exam platform, programs and cohorts, availability, deep links, course numbers, and subject changes. |
| B. Learners and organizations | CS-23 to CS-33, CS-38, CS-39 | User records, learner type and location, divisions and external organizations, assignments, proxy enrollment, withdrawal, manager delegation, external learner login, transcript and certificate access, paying by card, and competency assessment. |
| C. Standards, trainers, pricing, and reporting | CS-34 to CS-37 | The technical standard for vendor-built e-learning, instructor records across systems, pricing by organization unit, and the reporting field reference. |
| D. Higher-level administration | CS-43 to CS-50 | The tasks of the administrator who configures the portal: subjects and parent subjects, security roles and permissions, organizational units and groups, custom fields, email triggers, learning preferences, bulk user loads, and course catalog management. |

## The boilerplates

### A. Catalog items and content

| Id | Title | Kind | What it covers |
|---|---|---|---|
| CS-01 | Create an online class with the Content Uploader | Job aid | Upload a SCORM or AICC package, complete the General tab and catalog tabs, set availability and pricing, preview, and publish. |
| CS-02 | Create and manage material items | Job aid | Create a material item from a file or link, choose the material type, complete the catalog tabs, and handle student handouts. |
| CS-03 | Create and manage video items | Job aid | Upload a video with the streaming minimums, complete its metadata, and offer paid external use through a priced curriculum. |
| CS-04 | Preview online content before publishing | Job aid | Find a draft item in the catalog with the Draft filter, preview it from the Course Console, and check for retired plug-ins before publishing. |
| CS-05 | Create and maintain instructor-led events | Job aid | Create an event, complete its properties, custom fields, availability, pricing, training units, and session defaults, then copy, edit, or deactivate it. |
| CS-06 | Create, edit, and cancel sessions | Job aid | Schedule a session from an event with parts, instructors, resources, restrictions, waitlist, cost, pre-work and post-work, and emails, then edit or cancel it. |
| CS-07 | Create and maintain ILT locations | Job aid | Build the region, city, building, and room hierarchy with its naming rules and field lists. |
| CS-08 | Create, maintain, and re-version curricula | Job aid | Create a curriculum with its structure, prerequisites, availability, and pricing, publish it, and re-version it when the structure changes. |
| CS-09 | Subscription curricula | Job aid | Set up a curriculum sold as a time-limited subscription, with its placeholder item, per-sale pricing row, and versioning. |
| CS-10 | Subscription curricula short steps | Job aid | A short checklist for a new or converted subscription curriculum, the per-sale pricing row, adding courses, and the usage report. |
| CS-11 | Tests and quizzes | Job aid | Plan a test, build question bank categories, load questions, configure the Test Engine, set availability and pricing, and manage versions. |
| CS-12 | Question import | Job aid | Load questions and answers through Edge imports, validate before load, read the common errors, and complete the template fields. |
| CS-13 | Certifications | Job aid | Choose how to deliver a certification, then build it: general fields, framework sections and credits, scheduling, and emails. |
| CS-14 | Create a certification object | Job aid | The five-stage overview of building a certification object and what changes when a saved certification is edited. |
| CS-15 | Proctored exams | Job aid | The exam owner's steps with a test center vendor and a remote proctoring vendor, and the learner's steps. |
| CS-16 | Create programs and cohorts | Job aid | Create a program with its structure, community template, and cohort defaults, add catalog metadata, and create a dated cohort. |
| CS-17 | Manage the standard reaction survey for a cohort | Job aid | Keep or remove the default reaction survey for a cohort before it completes. |
| CS-18 | Set availability on a learning object | Job aid | Choose who can find, see, and enroll in a learning object with organizational units, learner types, divisions, and groups. |
| CS-19 | Create training deep links | Job aid | Create stable links to training with the Deep Link Generator and understand why database ids change with each version. |
| CS-20 | Reserve a course number | Job aid | Reserve the next free unique course number in a shared list before creating the learning object. |
| CS-21 | Phase out learning objects | Job aid | Check dependencies and deactivate events, curricula, online classes, videos, materials, and tests safely. |
| CS-22 | Subject change checklist | Job aid | Record a catalog subject change and work through the downstream systems and owners that it affects. |
| CS-40 | Monthly upkeep of subscription curricula | Job aid | Find and remove inactive learning objects from subscription curricula, add new ones each month, and run the group and pricing row model with Link Expiration. |
| CS-41 | Remote proctored exam, learner guide | Job aid | Register, schedule, prepare the room and PC, install the proctoring application, take the exam, and know what data the proctoring service keeps. Learner-facing. |
| CS-42 | External exam platform: curriculum structure and login support | Job aid | How a certification curriculum is structured around a proctored exam item, when the exam platform profile is created, login support, and extra attempts. |

### B. Learners and organizations

| Id | Title | Kind | What it covers |
|---|---|---|---|
| CS-23 | User records | Job aid | Search for external users, reactivate rather than duplicate, and complete every field group of a user record. |
| CS-24 | Learner type | Reference | The learner type organizational unit, its fields, and a starting internal and external hierarchy. |
| CS-25 | User location | Reference | The country-under-market hierarchy with ISO 3166 ids and example custom fields for market, region, and regional discount. |
| CS-26 | Divisions and external organizations | Job aid | Search the division hierarchy before adding, create a division from the account master data, and add an optional billing unit. |
| CS-27 | Learning assignments | Job aid | Assign training to one learner, a list, or a group with the Learning Assignment Tool, standard or dynamic, with workflow and email options. |
| CS-28 | Proxy enrollment | Job aid | Enroll a learner through a managed transaction, set payment and billing type, approve, and record refunds or extra charges. |
| CS-29 | Withdraw an enrollment | Job aid | Withdraw a learner from a session roster, cancel a session, and remove the training from the transcript. |
| CS-30 | Manager delegate | Job aid | A line manager shares Assign Training and Approve Training with chosen direct reports. |
| CS-31 | External learner login | Job aid | Register with a one-time password, choose the organization, sign in for the first time, and launch training. Learner-facing. |
| CS-32 | Competency assessment for the employee | Job aid | Complete a self-rating, create a development plan from the recommended actions, and find the results later. Learner-facing. |
| CS-33 | Competency assessment for the manager | Job aid | Review a team member's assessment, adjust the average rating, and approve the development plan. Manager-facing. |
| CS-38 | Learner access to the transcript, materials, and certificates | Job aid | Open the transcript, find a training, download its materials, and download the completion certificate. Learner-facing. |
| CS-39 | Search for training and pay by card | Job aid | Sign in, search the public catalog, add to cart, check out with a card, and find the training on the transcript. Learner-facing. |

### C. Standards, trainers, pricing, and reporting

| Id | Title | Kind | What it covers |
|---|---|---|---|
| CS-34 | Web-based training specification | Standard | The technical requirements for vendor-built e-learning: HTML5, media settings, browsers, SCORM 1.2 packaging, file naming, completion, bookmarking, and testing. |
| CS-35 | Instructor records | Job aid | Register a trainer across the qualification system, Cornerstone, the ticketing tool, and the resource planning tool, keep certifications current, and remove a trainer. |
| CS-36 | Pricing by organization unit | Job aid | The pricing rows that give each audience its price, the internal zero-price row, discount rows, and the checks. |
| CS-37 | Reporting field reference | Reference | A dictionary of the report types and standard reporting fields in Cornerstone, one short meaning per field. |

### D. Higher-level administration

Written from Cornerstone's public help, checked on 2026-12-10. Each file cites its pages.

| Id | Title | Kind | What it covers |
|---|---|---|---|
| CS-43 | Manage subjects and parent subjects | Job aid | Create parent and child subjects, translate titles, set equivalent subjects, move, edit, and delete subjects, and keep the tree browsable. |
| CS-44 | Security roles and permissions | Job aid | Create a security role with permissions and constraints, assign it by user, organizational unit, or group, review who holds a permission, and the learning administration permissions a catalog or ILT administrator needs. |
| CS-45 | Organizational units and groups | Job aid | The standard organizational unit types, creating a unit, requesting a custom unit type, and building dynamic groups with criteria. |
| CS-46 | Custom fields for learning objects and users | Job aid | Create training custom fields and user record custom fields, their types and limits, where they appear, and how they reach reports. |
| CS-47 | Email triggers and notifications | Job aid | Find the trigger for an action, create or edit an email with its conditions, recipients, tags, and availability, and set learning object level emails. |
| CS-48 | Learning preferences a learning administrator sets | Reference | The preference pages for catalog browsing and search, Learner Home, approval defaults, ILT sessions and rosters, the transcript, and the Learning Assignment Tool, with the settings that matter. |
| CS-49 | Bulk user loads with Edge Import | Job aid | Prepare a user file from the template, configure and validate a data load, run it, read the results, and know the limits and the difference from a scheduled feed. |
| CS-50 | Course catalog: find, edit, and bulk-update learning objects | Job aid | Search the Course Catalog, edit each tab of a learning object, set active status, use the Learning Admin Console, and batch edit. |

## How to adapt the set

1. **Decide which files the organization adopts.** Not every organization sells training, runs cohorts, or assesses competencies. Drop the files that do not apply.
2. **Fill in the placeholders once.** Every file ends with a table of the placeholders it uses. The same placeholder means the same thing in every file. The most common ones are listed below.
3. **Set the defaults.** A rule marked "(default; set the organization's own rule)" was one organization's policy, kept because a new organization needs some rule there.
4. **Confirm each menu path in the current Cornerstone release.** The paths come from guides written between 2017 and 2024. Screens move.
5. **Add the organization's custom fields.** Custom fields, custom organizational units, and automation that only one organization had were removed. Where a file names a custom field as an example, replace it with the organization's own.
6. **Publish under the organization's own document control.** Give each adopted file the organization's id, owner, and review date.

## Common placeholders

| Placeholder | What to put there |
|---|---|
| <organization> | The organization's name. |
| <LMS address> | The web address of the organization's Cornerstone portal. |
| <LMS administrator> | The role or team that administers Cornerstone. |
| <ticketing tool> | The tool where requests and incidents are logged. |
| <resource planning tool> | The tool that schedules instructors, rooms, and equipment. |
| <identity system> | The sign-on or directory system that creates user accounts. |
| <intranet site> | The internal site where guides and links are published. |
| <course number list> | The shared list where course numbers are reserved. |
| <support contact> | The address or number learners use for help. |
| <proctoring vendor>, <test center vendor> | The organization's exam delivery vendors. |
| <ERP system> | The finance system that holds account and billing data. |
| <custom field list> | The organization's own custom fields, where a file says they were removed. |

## What the set does not cover

- Screen recordings and screenshots. The boilerplates are text. Add the organization's own screenshots when it adopts a file.
- Cornerstone features that neither the source guides nor group D covered, for example learning communities beyond the program template, mobile app setup, observation checklists, Reporting 2.0 report building, and Edge integrations other than imports.
- Screens that the public help leaves open. Every file says "confirm in the current release" at each such point rather than guess.
- Screen captures. No file has one yet; the captures each file needs are listed in CAPTURES.md, to be taken once a portal that can be shown is available.
- Commercial content: prices, discount percentages, part numbers, and sales processes were removed and are not reconstructed.

## Related documents

The Docebo process library in the same project carries the same concepts as work instructions for Docebo, in its section 4, with the library's own ids. The two sets are independent; neither cites the other.

## Change history

| Version | Date | Author | Change | Approver |
|---|---|---|---|---|
| 0.1 | 2026-12-10 | Library owner | First boilerplate set, 37 files from former job aids | |
| 0.2 | 2026-12-10 | Library owner | Added CS-38 to CS-42 from further source guides and CS-43 to CS-50 from Cornerstone public help; 50 files | |
| 0.3 | 2026-12-10 | Library owner | Audited CS-01 to CS-42 against Cornerstone public help; xAPI added to the content standards; Currency check and Sources sections added; CAPTURES.md started | |
