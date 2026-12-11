---
type: reference
id: CS-34
title: Web-based training specification
kind: Standard
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Web-based training specification

This standard sets the technical requirements for web-based training (WBT) packages built for, or bought by, the organization and loaded into Cornerstone.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

A content package that meets this standard loads, plays, tracks, and resumes correctly in Cornerstone on every supported device. The standard covers content format, size and media, responsive design, packaging, completion status, bookmarking, testing, and debugging. It applies to internal developers and to external content vendors. The organization's branding, look-and-feel, and information security requirements are set in <brand and security standards>, not here. The content, objectives, and learning features of each course are set by the project.

## Who uses this

- Content developer or vendor: builds and tests packages to this standard.
- Instructional designer: states project-specific choices, such as completion rules and alternative packaging.
- LMS administrator: runs acceptance tests in Cornerstone before release.

## Before you start

- The project states any requirement that differs from this standard, for example SCORM 2004, AICC, or xAPI packaging, or a different completion rule.
- Cornerstone accepts four content standards through the Content Uploader: SCORM 1.2, SCORM 2004, AICC, and xAPI (Tin Can). For SCORM 2004, Cornerstone implements the 3rd edition and advises building to it; 2nd edition packages are likely to work. Each ZIP file holds one standard only, and the Content Uploader accepts up to 2 GB per file.
- The project states whether an offline version of the course is needed. In most projects it is, as a PDF or a slide file (or both) with all significant content, including questions and answers (default; set the organization's own rule).

## Requirements

### 1. Content technology

1. **Use HTML5.** Content must be built in HTML5. It must not use Adobe Flash or Shockwave, Microsoft ActiveX, ASPX, PHP, Java applets, or any other proprietary run-time technology.
2. **Use common libraries only.** Widely used JavaScript helper libraries and frameworks, such as jQuery or React, are acceptable.
3. **Use any authoring tool that complies.** Content may be built with any authoring tool, for example Articulate Storyline, if the output meets this standard. Where the tool lacks a required feature, the vendor adds a wrapper or run-time change to supply it.

### 2. Size and bandwidth

4. **Keep the package under the size limit.** A packaged course must not exceed 750 MB (default; set the organization's own limit). The Content Uploader itself accepts a ZIP file of up to 2 GB.
5. **Use the least bandwidth needed.** Content should need no more bandwidth than the course objectives require.
6. **Encode video as MP4.** Video must be MP4 with H.264 video and AAC audio, at the lowest resolution and frame rate that serve the objectives.

| Setting | Requirement |
|---|---|
| Video bit rate | 1 Mbps or less preferred. Never below 150 kbps. |
| Audio bit rate | Never below 44 kbps. |
| Frame rate | No higher than 25 frames per second, in general. |
| Resolution | No full-screen, high definition, or 4K video, in general. |
| Detailed visuals | Use a pan-and-zoom treatment instead of high resolution, so small screens stay readable. |

### 3. Responsive design

7. **Adapt to every device.** Content must follow current responsive design practice and render correctly on all screen sizes. It must meet the course objectives and design criteria on every form factor.
8. **Test on the supported platforms.** At a minimum, the vendor tests delivery, rendering, and completion on the platforms below (default; update the list to the browsers the organization supports). Cornerstone supports the latest stable versions of Microsoft Edge (Chromium), Google Chrome, Mozilla Firefox, and Apple Safari; it does not list Linux. Its mobile app supports the two most recent versions of iOS and iPadOS and Android 9 or later.

| Platform | Browsers |
|---|---|
| Windows computer | Microsoft Edge, Mozilla Firefox, and Google Chrome |
| macOS computer | Apple Safari and Google Chrome |
| Android phone | Google Chrome |
| Android tablet | Google Chrome |
| iOS phone | Apple Safari and Google Chrome |
| iOS tablet | Apple Safari and Google Chrome |
| Linux computer | Mozilla Firefox and Google Chrome or Chromium |

### 4. Packaging and delivery

9. **Package as SCORM 1.2, single SCO.** Content must be packaged as ADL SCORM (Sharable Content Object Reference Model) 1.2 with a single sharable content object (SCO) (default; set the organization's own rule). A project may instead require SCORM 2004 3rd edition, AICC (Aviation Industry Computer-Based Training Committee), or xAPI (Experience API) packaging. An xAPI package contains exactly one tincan.xml file, and that file marks the package root. Cornerstone does not support content players, the local network player, standard reports, or course duration for xAPI courses.
10. **Comply fully with SCORM 1.2.** Content must comply with the SCORM 1.2 standard and follow accepted practice for SCO development.
11. **Pass the conformance test.** Content must pass the ADL SCO Run-Time Environment Conformance Test. The vendor saves the test log to a file and delivers it with the content.
12. **Include the manifest and schemas.** The package must contain the imsmanifest.xml file and every SCORM and extension schema file at the root of the package, with no folder prefix.
13. **List every file in the manifest.** Every file in the package must be listed and correctly referenced in the manifest, except files that SCORM excludes from it. Every path in the manifest must be a valid relative path to an existing file.
14. **Make no external calls.** Content must not reference any file or resource outside the package, by static or dynamic reference. No request may return a 404 error at run time, even one that shows no message. Content must not send or receive any web traffic, including GET and POST requests, to any destination other than the LMS and the subsystems integrated with it. This applies to video and static assets too.
15. **Name files safely.** File and folder names must work on Windows and on Unix or Linux.

| Rule | Detail |
|---|---|
| Allowed characters | A to Z, a to z, 0 to 9, hyphen, and underscore. No spaces or other characters. Lowercase is preferred. |
| Periods | One period separates a file name from its extension. Folder names contain no period. |
| Uniqueness | Names in a folder must be unique regardless of case. For example, page.html and Page.html may not share a folder. |

16. **Deliver a clean ZIP file.** The deployable package is a ZIP file with relative paths. The manifest and related files sit at the root of the ZIP file, with no containing folder. The ZIP file contains no files left by cross-platform work, such as .DS_Store or resource fork files.
17. **Deliver the source files.** The vendor delivers the complete source files needed to rebuild the package, separately from the package.

### 5. Completion status

18. **Follow the project's completion rule, or this default.** Where the project sets no rule, the provisions below apply. With SCORM 1.2, the course reports incomplete or completed. Every result other than a successful completion reports as incomplete.
19. **Report scores for an exam.** A course with a scored final exam reports incomplete if the learner does not reach the passing score. It reports passed and the actual score if the learner does.
20. **Report viewing for other courses.** A course with no scored final exam reports completed when all content has been viewed, and incomplete otherwise.
21. **Never reverse credit.** Once the learner has credit for a SCO or course, the content must not change that status.
22. **Explain completion in the introduction.** Each course states its completion criteria in the introduction. The criteria name the sections the learner must view and the conditions for any activity, quiz, or exam.
23. **Show the status at the end.** Each course shows its completion status in the final sequence, or as a persistent element of the interface. If the learner has passed the final quiz but has not viewed every required section, the course highlights that it is not complete. At a minimum, the quiz result and course exit show the status.

### 6. State management and bookmarking

24. **Save and resume progress.** Content must use the state management tools of the packaging standard to store status and suspend data, and to resume at the right point. With SCORM 1.2, the course uses cmi.core.lesson_location, cmi.suspend_data, and LMSCommit for status and bookmarking.
25. **Offer to resume.** When the learner returns, the course offers the choice to resume from the bookmarked location.

### 7. Testing

26. **Test before delivery.** The vendor completes functional and technical testing before delivering a candidate package. The tests below are the minimum.

| Test | What it verifies |
|---|---|
| Error handling | The code checks the results and error values of every function, library, and API call, including every call that exchanges data with the LMS or a learning record store (LRS). Every run-time error is written to the browser JavaScript console, examined, and fixed. |
| Playability review | Navigation, video, audio, and animation work as intended, and every knowledge check, exercise, simulation, and exam scores correctly, on every platform in the responsive design section. |
| Bookmark test | The course sets a bookmark on exit, offers to resume, and resumes at the right point with every status set. |
| Completion test | The course sends the correct score and completion status to the LMS. |

27. **Deliver the test results.** The vendor delivers detailed results of all testing with the project deliverables.
28. **Add an error mode switch, where agreed.** Optionally, the vendor adds an error display mode that is hidden from the learner by default. The modes are Silent (the default), Alert (errors show in a JavaScript alert), and Log (errors, with their calling values and results, are posted as JSON to a configured address). A configuration file in the package sets the initial mode. If Log is set without an address, the course treats it as Silent. A hidden key sequence, agreed with the organization and usable on every supported platform, switches the mode for troubleshooting. If no log address is configured, the sequence skips the Log mode.

### 8. Debugging

29. **Provide a debug option.** All code offers an option to show or log every call that exchanges data with the LMS or LRS. At a minimum, the log goes to the browser JavaScript console, together with every run-time error.
30. **Add a debug mode switch, where agreed.** Optionally, the vendor adds a debug mode that works like the error mode switch in requirement 28 of the testing section. Its modes are Silent (the default), Alert (calling values and results show in a JavaScript alert), and Log (posted as JSON to a configured address). The same configuration, fallback, and hidden key sequence rules apply.

## Testing outside the organization's LMS

A vendor can run every test in the testing section on any LMS that supports SCORM 1.2. A vendor with no LMS can use a hosted SCORM test service such as SCORM Cloud. A free tier of such a service generally covers most courses. A course with large video files may need a paid tier, or small placeholder videos that are replaced before the final build. A package that meets this standard and passes these tests will generally run without technical issues in Cornerstone. The LMS administrator then runs acceptance tests in Cornerstone as the project requires.

## Publishing guidance

Most failures in otherwise sound courses arise at the final publishing step of the authoring tool. The content developer should:

- give titles and identifiers unique values, such as the assigned <course number> and sequential module numbers, using only letters, numbers, and hyphens
- check the reporting and tracking settings against the completion status section, especially how the tool defines complete (if some content is optional, all slides viewed is the wrong rule), and
- publish as HTML5 only, using the tool's option for its modern player and excluding Flash.

## Checks

- The package passes the conformance test, and the log is delivered.
- The package loads in the <test portal> with no 404 errors and no external requests in the browser network log.
- Completion, score, and bookmark behave as specified on every platform in the responsive design section.
- The deliverables include the package, the source files, the offline version where required, and the test results.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <brand and security standards> | The documents that set branding, look-and-feel, and information security rules for content. |
| <course number> | The course number format assigned to each course. |
| <test portal> | The Cornerstone test or staging portal used for acceptance tests. |

## Currency check

- Added the four content standards Cornerstone accepts today (SCORM 1.2, SCORM 2004 3rd edition, AICC, and xAPI) and the rule of one standard per ZIP file.
- Added the Content Uploader limit of 2 GB per ZIP file; the 750 MB package limit stays as the organization's own default.
- Added the xAPI package rule (one tincan.xml file at the root) and the features that xAPI courses do not support.
- Added Cornerstone's supported browsers and mobile operating systems beside the organization's test platform table, which is unchanged.
- The packaging, completion, bookmarking, and testing rules are the organization's standard, not Cornerstone facts, and were not audited.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, all pages last published 2026-12-07:

- Content Uploader - Upload Files, https://help.csod.com/help/csod_0/Content/Content/Content_Uploader/Create_New_Online_Course/Content_Uploader_-_Upload_Files.htm
- xAPI Package Support, https://help.csod.com/help/csod_0/Content/Catalog/xAPI_Package_Support/xAPI_Support.htm
- General Minimum Requirements, https://help.csod.com/help/csod_0/Content/General_Minimum_Requirements.htm

## Related boilerplates

CS-01 Create an online class with the Content Uploader; CS-04 Preview online content before publishing.
