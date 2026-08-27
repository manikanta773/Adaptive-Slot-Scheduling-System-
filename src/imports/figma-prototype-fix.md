This is happening because your **Approvals button is navigating to an Admin frame** (or to a frame that contains the Admin sidebar), so when you click Approvals inside Principal/Club/Student, the prototype “jumps” into the Admin flow and the sidebar appears to “change.” In Figma prototypes, the sidebar doesn’t “stay” automatically—you must navigate only to frames inside the **same role’s portal**. [youtube](https://www.youtube.com/watch?v=IPYuGkCdwno)

## What to do in Figma (fix)
### 1) Create separate flows per role
Make 4 sections (or pages) and keep frames grouped:
- Admin Portal: `Admin_Dashboard`, `Admin_Resources`, `Admin_Users`…
- Principal Portal: `Principal_Dashboard`, `Principal_Approvals`, `Principal_Reports`…
- Club Lead Portal: `Club_Dashboard`, `Club_Scheduling`, `Club_ApprovalsStatus`…
- Student Portal: `Student_Home`, `Student_Events`, `Student_Certificates`…

This prevents “cross-linking” to the wrong role screens. [forum.figma](https://forum.figma.com/ask-the-community-7/prototyping-with-components-27989)

### 2) Rewire the sidebar interactions for each role
Inside **Principal sidebar**, the Approvals item must be:
- Prototype: **On click → Navigate to → Principal_Approvals frame**
Not:
- Navigate to `Admin_Approvals` (even if it looks the same). [youtube](https://www.youtube.com/watch?v=IPYuGkCdwno)

Do the same for Club Lead and Student sidebars—each menu item must point to its own role-specific destination. [forum.figma](https://forum.figma.com/ask-the-community-7/prototyping-with-components-27989)

### 3) Don’t reuse one “universal sidebar” with hardwired links
If you made one sidebar component and its Approvals link is wired to `Admin_Approvals`, every instance (Principal/Student/Club) will go there. That’s exactly the bug you’re describing. [forum.figma](https://forum.figma.com/ask-the-community-7/prototyping-with-components-27989)

**Better options:**
- Create **4 sidebar variants** (Admin/Principal/Club/Student) with separate links, or
- Keep one sidebar design, but for prototyping use role-specific “local copies” so each copy can have its own Navigate-to targets. [youtube](https://www.youtube.com/watch?v=qP1WnAFwvhg)

### 4) Add a “Portal label” so you can detect wrong navigation
Put a visible label in the header like:
- “Admin Portal”
- “Principal Portal”
- “Club Lead Portal”
- “Student Portal”
So when you click Approvals you can instantly see if it jumped to the wrong portal. [youtube](https://www.youtube.com/watch?v=IPYuGkCdwno)

## Why it happens (in one line)
Your sidebar item is connected to the **wrong destination frame**, usually because the component was duplicated from Admin and kept the same prototype wiring. [youtube](https://www.youtube.com/watch?v=IPYuGkCdwno)

If you want, send one screenshot of your **Prototype tab wiring for the Approvals item** (Principal sidebar instance). I’ll tell you exactly which “Navigate to → frame name” you must change to stop it switching to Admin.