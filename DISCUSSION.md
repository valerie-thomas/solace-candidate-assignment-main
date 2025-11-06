Short-term improvements (ie. what would be next on my agenda if I were to devote more time to this)
1. (Back- and front-end) Replace single text box search with inputs appropriate to each field. This would allow us to optimize the DB query and offer more deliberate filtering options to users (such as a number dropdown for minimum years in practice, or city/state dropdowns)
2. Normalize PostGres DB (add a table for specialties, and advocate-specialties to track the cross-section of each advocate's specialties instead of resorting to storing as a JSON array)
3. (Front-end) Revisit presentation of the table rows. I made some small improvements here, but it's still far from enterprise ready.
4. (Front-end) Add sort functionality when clicking on table headers.
5. (Back- and front-end) Add pagination to API and table
6. (Front-end) Ensure table is responsive, both in terms of utilizing width of larger browsers and in terms of reformatting to fit mobile/tablet views
7. (Front-end) Improve presentation for specialties, either by wrapping in an expandable div/button or by wrapping each specialty in a small card to reduce amount of vertical space taken up by each. This could be paired with an input that allows users to select specialties, in which case we could hide any specialties which the user hadn't selected.
8. (Front-end) Improve presentation for phone number, most likely by adding a mask to format as (###) ###-####


Room for improvement (ie. Tech Debt that I'd want to address with even more time)
1. I don't love the usage of Tailwind with custom classes. I haven't used Tailwind before, so wound up with a few custom classes for styles that I bet Tailwind has controls for.
2. The results table doesn't have rounded corners on the bottom. I tried a few different ways of handling this (such as using border-separate on the table and rounded-br-md/rounded-bl-md on the bottom-most cells), but was unable to find a working solution. That's also likely due to a lack of experience with Tailwind; I'd prefer to find a solution within that framework, but if necessary we could resort to custom CSS to achieve the desired look.
3. The colors for the Reset button and table header background aren't quite the same as Solace branding on the main site. I used the closest Tailwind colors I could find, but hopefully the actual Solace repo would already have the needed branding styles to be used here.