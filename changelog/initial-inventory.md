This file contains an inventory of initially identified bugs and areas of improvement

# Functional
    # High Priority
    (DONE) 1. Reset button does not clear search
    (DONE) 2. Search button initiates search, but results do not appear to be filtered (array includes all available advocates even when filter is a string of gibberish which should not match anything)
    (DONE) 3. Search throws 'Uncaught TypeError: advocate.yearsOfExperience.includes is not a function' on front-end
    (DONE) 4. On load, the browser displays 'Error: Hydration failed because the initial UI does not match what was rendered on the server.
    See more info here: https://nextjs.org/docs/messages/react-hydration-error'

    # Medium Priority
    (DONE) 1. Console log for search includes debugging messages, such as 'filtering advocates...' and response array
    2. Migrate to a usable DB (postGres suggested based on existing code)

    # Low Priority (Assumed useful functionality)
    (N/A - Search runs automatically as user enters text) 1. Enter key from search bar does not initiate search
    2. Clicking on table headers does not sort results
    3. NextJS version is outdated
    4. Table includes city, but not state. It seems a fair assumption that most users will want to filter by state as well as city (ie. in cases where Aurora could be Aurora, CO or Aurora, IL).
    5. Similarly, it would be useful to be able to search by certain fields (such as specialty) specifically, rather than using a general text search.
    (DONE) 6. Specialties are unsorted, which increases the time it will take for patients to find a doctor serving a specific specialty.

# Presentation
    # High priority
    (DONE) 1. 'Solace Advocates' (the assumed page header) lacks formatting
    (DONE) 2. The search bar lacks formatting
    (DONE) 3. Search and Reset buttons lack formatting (grouped because the formatting for these two should be standardized)
    (DONE) 4. Table lacks formatting
        a. Headers
        b. Body (minus fields listed below, which should have more specialized formatting)
        c. Specialties
        d. Phone Number
    
    # Medium priority
    1. The site is non-responsive to larger screen sizes. It will grow to a certain size/width and then remain static as screen size increases.
    2. The site is non-responsive to particularly small screen sizes (ie. mobile). Both a horizontal and vertical scroll bar will be displayed, but the table will not be viewable without scrolling.

    # Low priority
    1. The table layout isn't ideal. City seems like it ought to be the /first/ item users see, followed by name and specialties (or perhaps even specialties and then name). 
    2. Specialties are always expanded, which makes it difficult to view more than 1 or 2 advocates at a given time. This might be more ideal as an expandable component
