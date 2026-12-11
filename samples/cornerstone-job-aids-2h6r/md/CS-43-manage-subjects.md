---
type: task
id: CS-43
title: Manage subjects and parent subjects
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Cornerstone public help, checked 2026-12-10
---

# Manage subjects and parent subjects

This job aid guides the catalog administrator through creating, organizing, editing, and deleting the subjects that learners use to find training in Cornerstone.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it. This file was written from Cornerstone's public help documentation, listed under Sources, not from any organization's own guide.

## Purpose

Subjects are the category names attached to learning objects. Learners filter search results by subject, browse the subject tree, and pick subjects of interest on their profile or on Learner Home, which drives the "Inspired by your Subjects" recommendations where that carousel is enabled. A learning object may carry any number of subjects. A clear subject tree with a small number of parents and well-named children is the difference between a catalog learners can browse and one they cannot. This job aid covers the subject tree itself; attaching a subject to a learning object is covered in the job aid for each learning object type.

## Who uses this

| Role | Responsibility |
|---|---|
| Catalog administrator | Owns the subject tree, creates and edits subjects, and approves new subject requests. |
| LMS administrator (learning management system administrator) | Grants the permission and supports translations. |
| Course owner | Requests a subject and attaches subjects to learning objects. |

## Before you start

- The catalog administrator holds the permission Subjects - Manage, in the Learning - Administration category. It grants the ability to create and edit subjects.
- The organization has agreed a subject model: which parent subjects exist, how deep the tree goes, and who approves a new subject. Record it in <subject model>. A starting rule: one level of parents, children under them, and no subject that duplicates another (default; set the organization's own rule).
- For a portal with more than one language, the administrator creating a subject is signed in with the display language that should become the subject's default language. The default language is set from the creator's user record at creation and cannot be changed afterward.
- The list of equivalent subjects, if any, is known. An equivalent subject is an existing subject that Cornerstone treats as the same for search; it cannot be created from inside the equivalence setting.

## Steps

### Open the subject list

1. **Open Subject Management.** The catalog administrator goes to Admin > Tools > Learning > Catalog Management > Subjects.
2. **Choose a view.** The administrator selects Branched View to see subjects grouped under their parents, with an expand icon beside each parent, or Flat View to see every subject in one list with a Parent Subject column.
3. **Check for an existing subject.** Before adding, the administrator searches the list for the same or a similar name. A subject name links to Global Search and shows every learning object that carries it, which is the quickest way to see how a subject is used.

### Add a parent subject

4. **Start a new subject.** The administrator clicks Add A New Subject.
5. **Enter the title.** The administrator enters the Subject Title. In a multi-language portal, the administrator clicks the Translate icon and enters the title in each available language, so that each learner sees the subject in their own display language. An untranslated subject shows in its default language.
6. **Leave the parent as None.** A parent subject has no parent of its own. The Parent Subject field keeps its default of None.
7. **Save.** The administrator clicks Save. Cornerstone assigns the subject an ID. A negative ID marks a subject that arrived through a content subscription or an integration rather than being created in the portal.

### Add a child subject

8. **Start a new subject** with Add A New Subject and enter the title as in step 5.
9. **Choose the parent.** The administrator opens the Parent Subject drop-down and selects the parent. The new subject becomes a child of that parent and appears under it in Branched View.
10. **Add equivalent subjects, if any.** The administrator clicks Add Subject under Equivalent Subject, selects an existing subject in the Find Subject window, and repeats for each equivalent. Equivalents are drawn from existing subjects only.
11. **Save.**

### Edit or move a subject

12. **Open the subject for editing.** In the Options column, the administrator clicks the Edit icon.
13. **Change what is needed.** The administrator renames the title or its translations, selects a different parent to move the subject, selects None to make it a parent, or adds and removes equivalent subjects with the Delete icon.
14. **Save or cancel.** The administrator clicks Save to keep the changes or Cancel to discard them.

### Delete a subject

15. **Check for learning objects.** A subject can be deleted only when it, and every child under it, has no learning object attached. The administrator clicks the subject name to open Global Search and confirms that nothing is attached, or reattaches those learning objects to another subject first.
16. **Delete.** In the Options column, the administrator clicks the Delete icon.

## Checks

- The new subject appears under the right parent in Branched View.
- In a multi-language portal, the title shows correctly in each language.
- A learner searching for training can filter by the new subject, and Learner Home recommendations use it once learning objects carry it.
- The portal stays under 1,000 subjects if it uses the Browse for Training page, which shows at most 1,000 subjects in its subject panel. Learner Home has no such limit.
- The <subject model> record is updated with the new subject and its owner.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <subject model> | The document or list that records the organization's parent subjects, depth rule, naming rule, and who approves a new subject. |

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, both pages last published 2026-12-07:

- Subject Management, https://help.csod.com/help/csod_0/Content/Catalog/Subjects/Subject_Management.htm
- Subject - Add/Edit, https://help.csod.com/help/csod_0/Content/Catalog/Subjects/Subject_-_Add_Edit.htm

## Related boilerplates

CS-01 Create an online class with the Content Uploader; CS-22 Subject change checklist; CS-05 Create and maintain instructor-led events; CS-08 Create, maintain, and re-version curricula.
