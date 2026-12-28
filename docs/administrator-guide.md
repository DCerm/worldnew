# World New Administrator Guide

This guide explains how to run the World New community app and its connected WordPress/WooCommerce website. It is written for an administrator or artist manager, not a developer. It covers the day-to-day work: publishing music and video, selling albums and tracks, setting up Lovebox services, managing the community, and checking what members and website visitors can see.

## Start here: which system does what?

There are two connected places to work:

- **Community app**: the artist dashboard, community feed, group conversations, media browsing, and a simpler Music Store for creating and editing tracks and albums.
- **WordPress website**: the public shop, WooCommerce products, product prices, product categories, downloadable files, Lovebox product pages, and checkout.

When a track or album is created in the community Music Store, it is saved as a WooCommerce product through the connection. When it is created in WordPress, its bridge settings tell the community app whether and how to show it there. In either case, WooCommerce is the system that takes payment and completes the purchase. A community checkout should take the member through the connected WordPress checkout rather than creating a separate payment record.

The settings that control **where an item appears** and **how it plays** are separate from the setting that controls **what it costs**:

- The normal WooCommerce price is the public website price.
- A community price override, if set, is the price shown to community members. If it is blank, the normal WooCommerce price is used.
- Website/community visibility checkboxes decide which audience can find the item.
- Playback settings decide whether a visitor hears a preview or a full stream. They do not make a product free or change its purchase price.

If a section or product is missing, first check its publish status, visibility settings, category, and the saved changes. A saved draft is not the same as a published product. If community-created releases are not reaching WordPress, the bridge connection may need attention from the person who maintains the site integration.

## Getting to the admin areas

Sign in with an account that has administrator access. The admin sidebar is the main starting point:

| Sidebar item | What it is for |
| --- | --- |
| Overview | Artist dashboard, feed, cover, and community management tabs |
| Memberships | Member plans and their WooCommerce product links |
| Music Store | Add and edit tracks and albums in a compact catalog |
| Links | Choose the links shown in the community header and sidebar |
| Add Media | Upload and manage community video entries |
| Categories | Edit the media categories and the Reels poster rule |
| Community | Open the community conversations |
| View Media | Browse the public-style media experience |
| Profile | Artist profile picture, details, global cover, and password |

Some admin links may be hidden from a menu by the Links settings. Hiding a link only removes its menu entry; it does not necessarily disable the page itself.

## 1. Artist dashboard and profile

### Dashboard tabs

The Overview page has three tabs below the artist cover: **Home**, **Music + Videos**, and **Community**.

- **Home** is the artist feed and overview. The artist can publish text updates, image posts, or polls. Recent feed items and the music player appear alongside it.
- **Music + Videos** opens the media browsing page. Use this to check the same sort of media experience members see; audio browsing is also available at `/media/audio`.
- **Community** is a management view for groups and topics. It is not the same thing as the full chat page. Use the sidebar Community item or the Open Community button to open the full group conversations.

### Change the artist profile

Open **Profile** in the sidebar. Upload a profile picture, update the display name and bio, then choose **Save profile**. The profile picture is uploaded as a file; it is not entered as an image URL.

The **Global Cover Picture** section changes the cover used across profile headers. Upload an image, or enter a publicly reachable image URL if that is how the image is hosted, then save it. The global cover is different from an individual user's profile picture. Use a wide image so it crops well in the cover area.

The final section changes the administrator's community-app password. Enter the current password, the new password, and the confirmation, then save. This password action concerns the community app account; WordPress sign-in may be linked through the site's sign-in flow.

### Post to the artist feed

On **Overview → Home**, use the **Post an artist update** box:

1. Type the update in the main text area.
2. To add a poll, select the chart/poll icon. Enter a question and at least two answer options; add more options if needed, then choose **Use poll**.
3. To add an image, select the image icon, choose an image, then choose **Use image**. The current form accepts common image formats and shows a 20 MB limit.
4. Choose **Post** to publish the update.

The poll or image is prepared in its popup, but it is not published until **Post** is selected. Members can comment on feed posts and vote in a poll. Each member can vote once in a poll. An administrator can add more answer options to an existing poll; this adds choices without replacing the existing choices or votes. The feed shows vote totals/results after a member has voted.

### Change the global cover from the dashboard

The Overview Home page also has a **Global profile cover** panel. Upload or enter the image URL and choose **Save global cover**. This is the same shared global cover setting as the Profile page.

## 2. Community groups, topics, and conversations

Community discussions are arranged as **groups → topics → threads**. A group is the broad conversation space, a topic is a subject inside that group, and threads/posts are the actual conversation. The full Community page lists groups and previews the first group's recent activity. Overview → Community is where an administrator creates and arranges group structure.

### Create a group

Go to **Overview → Community** and use **Create Group**:

- **Group name**: the name members will see.
- **Description**: a short explanation of what belongs in the group.
- **Visibility**: Public groups are openly listed; Private and Secret are restricted group types. Use the option that matches the intended audience.
- **Display order**: a smaller order value places a group earlier in the list. Save the group, then use **Save order** on its group card to rearrange it later.

The saved groups appear as cards below the creation form. Each card lets the administrator change the name, description, visibility, and order. Use **Open group** to visit the conversation area.

### Create and order topics

The dashboard shows a **Create Topic** form for the first group in the list. Enter a title and description, choose its display order, and save. The topic list for that group appears below. Use **Save order** beside a topic to change where it appears.

To create topics in another group, open that group and use the topic controls available there. Keep topic titles specific so people can find the right conversation.

### Use the full community

Open **Community** from the sidebar. The first two groups in the saved order are shown in the Pinned area; the remaining groups are listed below. Choose **Open** or a group name to see that group's topics. From a group page, members can create topics. Open a topic to post a titled thread and reply to existing unlocked threads. Locked threads do not accept new replies. The full community page also links to Group Topics and Media & Files. If an expected group is missing, return to Overview → Community and check that it was saved and that its visibility is appropriate for the account viewing it.

The admin dashboard's Community tab also includes a quick way to create a group and to open the first group's topics. Use the full community for everyday conversations; use the dashboard when arranging the group structure.

## 3. Music Store: creating tracks and albums

The community's **Music Store** is the simple place to manage audio. It is a paginated table, rather than a long page of every editing form. The table shows the release name, whether it is a track or album, price, publish date/status, and actions. Use **Previous** and **Next** to move between pages. Select **Edit** to open one release's settings, or **View** to open its website product page when available.

The top of the page has two creation buttons:

- **Add new track** creates a single-song WooCommerce product.
- **Add new album** creates an album product and its tracklist/package settings.

The **Media page music heading** field changes the heading above the music playlist on the Netflix-style media experience and the matching dashboard player. Save the heading after changing it. It does not rename individual songs or albums.

### Track fields

When adding or editing a track, complete the details that apply:

- **Title and artist** identify the release. If no artist is entered, the community display can use the artist default; do not type “World New” just to fill the field.
- **Description** is the track description. Plain text is easiest to read; the community formats descriptions for display rather than expecting visitors to read HTML tags.
- **Genre and duration** are display details. Duration should be the track's full length, such as `3:24`.
- **Normal website price** is the public WooCommerce price.
- **Community price override** is optional. When filled, community members see/use that price. Leave it blank to fall back to the normal website price.
- **Preview seconds** controls how long a preview is allowed to play. **Preview starts at** and **Preview ends at** let the preview use a particular part of the recording. Leave the end empty when the preview length should be calculated from the start and preview duration.
- **Cover image URL** sets the artwork. Use an image that can be reached publicly by both sites.
- **Stream URL override** is optional when the WooCommerce downloadable file is already configured. Use it only when the player needs a different public stream source.
- **Upload audio file** is a direct-upload/override option. The recommended primary source for a WordPress product is its WooCommerce downloadable file, so avoid maintaining two different “main” audio files unless an override is deliberate.

### Where a track appears

Use the visibility checkboxes deliberately:

- **Show on website** includes the release in the website music experience/product presentation.
- **Show in community** makes it eligible for the community music experience.
- **Show in Netflix music playlist** chooses whether the track is included in the music list beside the media shelves. This is separate from making it visible on the main Music page.
- **Feature this release** marks it for featured presentation where supported.
- **Status** controls whether the WooCommerce product is published, draft, private, or pending. For a release to be publicly purchasable, it normally needs to be published.

### Community playback choices

Choose one of the playback options:

- **Preview for everyone**: listeners get only the configured preview.
- **Full stream in community**: signed-in community listeners can play the full stream.
- **Preview free, full paid**: free members hear the preview; members with an eligible paid plan can hear the full stream.

These are streaming rules, not download permissions. A working public or authorized stream source is still needed. For a WordPress-created track, the source normally comes from the downloadable product file unless the bridge's stream URL override is used.

### Create an album: choose exactly one package method

Album setup offers two different ways to deliver the songs. Choose the method that matches how the album is sold. Do not mix the two methods for the same album.

#### Option A: use existing track products

Choose **Use existing track products** when each song already exists as its own track product. Select the songs and enter their order numbers. These songs remain individually purchasable, as well as being listed in the album. This is the right choice when each track needs its own product page, individual price, cart action, or purchase history.

If the album is being managed in WordPress with the Product Bundles extension, first save/update the album product, then open WooCommerce's **Bundled Products** tab and select the existing track products in the desired order. The bridge's Albums settings identify the release as an album and read its child track products for the album tracklist. Do not modify the Product Bundles plugin itself. Confirm each selected child is a real published track product and that the album product has the correct album category.

On the community Music Store, use the existing-track choice and select/order the existing track products from the list. If the list is empty, create and publish the individual track products first, then return to the album.

#### Option B: use one album ZIP

Choose **Use one album ZIP** when the album is sold as a single package and its songs are not separate products. In the community Music Store, upload the ZIP directly or paste an existing public ZIP URL. The upload is chunked and reports progress. Then add track rows in display order (the community form allows up to 100 rows). The rows can include title, artist, duration, preview seconds, and optional public web/iTunes-ready file URLs.

The ZIP is the album download. Track rows describe what is in the album; they do not automatically create separate WooCommerce products. Add public web audio URLs when each row should be playable as a stream in the community. An iTunes-ready file URL is a separate download-ready version, not the community stream source. Make sure URLs are publicly reachable by the intended buyer/player.

On WordPress, the ZIP workflow can also include a tracklist PDF, thank-you PDF, and iTunes guide PDF. Select files from the media library or enter valid file URLs. The upload control supports large chunked uploads, but the actual maximum may still depend on the hosting provider, disk space, web server, and PHP settings.

### Album-specific settings

Albums also have:

- **Show on website** and **Show in community** visibility controls.
- An album community playback mode (preview, full stream, or preview for free/full for paid members).
- An optional **community price override** and, where enabled, minimum offer price, offer-your-price, donations, and individual track sales controls.
- Ordered track rows, each with its own duration and preview seconds. Those track-level preview values determine the snippet for that song; they are not the album's full track duration.

The website product page uses the regular WooCommerce price. The community uses the community override when one is saved, otherwise it uses the regular product price. The purchase buttons lead through WooCommerce. This keeps both places attached to one product and one order system.

## 4. WordPress products and WooCommerce setup

Use WordPress when managing the shop catalogue directly, working with existing products, or configuring product details that only WooCommerce controls. In WordPress, open **Products**, add or edit a product, and use the normal WooCommerce product fields as well as the World New custom tabs in the **Product data** box.

The custom tabs group World New settings:

- **Tracks**: single-song classification, featured/visibility settings, community playback, community price override, artist, genre, duration, and preview window.
- **Albums**: album visibility, playback, package choice, album tracklist/files, and album community offer.
- **Videos**: community video classification/category, visibility, playback, preview duration, stream source, and posters.
- **Lovebox**: service-page copy, occasions, profile image, and service video gallery.

The WooCommerce tabs such as **General**, **Inventory**, **Linked Products**, **Advanced**, and **Bundled Products** still matter. The World New tabs do not replace WooCommerce's normal price, downloadable file, product image, categories, stock, or product status fields.

### Make a WordPress track

1. Create a WooCommerce product with a clear title and the normal product price.
2. If the product is sold as a file, enable **Downloadable** and add the full audio file under WooCommerce's downloadable files. This is the usual audio source. Set the product to **Virtual** if no physical shipping is required.
3. Set its product category to the site's track category (and any other suitable shop category). A track should not be categorized as an album unless it is intentionally an album product.
4. Open the World New **Tracks** tab. Mark it as a music track, set its artist/genre/duration and preview range, choose where it appears, and select the community playback rule.
5. Set a community price override only if community members should pay a different amount. Leave it blank to use the normal WooCommerce price.
6. Save/update the product, then check the community Music Store and public music page.

For the website preview player, the preview duration and start/end are controlled in the Tracks settings. Keep the full track duration in the duration field. A preview should be short; it must not be entered as the full duration.

### Make a WordPress album

1. Create the album product and set its normal WooCommerce price, cover/product image, description, and album product category.
2. Open the World New **Albums** tab and enable the album's community display if it should appear there. Set its community playback and community price rules.
3. Choose either **Use bundled track products** or **Use one album ZIP/manual files**.
4. For bundled products, save/update, open **Bundled Products**, choose the existing track products and order, and save again. Return to the Albums tab to confirm the album setup and visibility.
5. For a ZIP album, use the ZIP upload/URL and enter the manual ordered tracklist. Add a public web file for a track only when it should have its own stream source. Add the optional PDFs if they are part of the buyer's package.
6. Save/update and test the product page, community album page, track order, prices, and play buttons.

Bundled products and ZIP albums are different sales models. A bundle consists of actual child track products and supports individual track sales. A ZIP is one album download with descriptive track rows; those rows are not standalone products.

### Make a WordPress video product

1. Create a WooCommerce product in the site's **videos** product category. Set its normal price and product image as needed for sale.
2. If the video is downloadable, add the video under WooCommerce's downloadable files. The World New Videos tab uses this as the stream source unless a stream URL override is supplied.
3. Open **Videos** in Product data and mark the product as a community video.
4. Select **Show in community app** if it should appear in the community.
5. Choose the community category: Movies, Reels, Mixtapes, or Behind the Scenes.
6. Select the member playback rule and enter preview seconds/start/end. Choose the portrait poster, landscape poster, and per-video poster preference where available. Upload/select images with the correct orientation: portrait for vertical artwork; landscape for wide artwork.
7. Save/update and check the selected category page and media shelves.

### General WordPress product rules

- **Product image** is used as the principal artwork for music products unless a custom artwork source overrides it.
- The normal WooCommerce price is for public website buyers. Do not put the community override in the normal price field unless both audiences should pay that same price.
- **Draft** products are not public releases. Check status before troubleshooting a missing product.
- Product category determines how shop products are grouped; World New custom checkboxes determine whether an item is treated as music/video and where the community may display it. Use both correctly.
- When changing a product, choose **Update** and wait for the save to finish before checking the community.

## 5. Video publishing in the community

Use **Add Media** from the community admin sidebar for video entries. Audio tracks and albums belong in **Music Store**, not Add Media.

Choose **Add New**, then fill in the video details:

- **Title** and **Description** identify the release.
- **Category** controls which media shelf/category page contains it. Choose the intended category rather than leaving it uncategorized.
- **Visibility** controls access: Whole community, Paid users, Specific plan, or Public. If Specific plan is chosen, also select the plan.
- **Upload media file** stores the playback file with the community app. Alternatively use a public **Playback URL** for externally hosted video. Use one working source.
- Upload a **Portrait poster** and/or **Landscape poster**, or supply the corresponding poster URL. Select which poster is shown on the frontend. The portrait option is meant to display as portrait, not to be cropped into a wide image.
- **Featured artists**, **Preview seconds**, and **Tags** provide display/search details.
- **Featured hero title** marks the main featured video for the top hero presentation.

Choose **Publish media** and wait for uploads to finish. Large uploads show progress. After saving, use **Edit** on the card to update details or replace files. The three-dot menu can hide an item from the public homepage/media pages or delete it permanently. Hiding is reversible; permanent deletion removes the record and locally uploaded files and cannot be undone. A video card can also be marked as featured from its **Set as featured** action.

Community video entries and WooCommerce video products serve related but different purposes. Use the community upload for a media-library entry controlled by the community app. Use a WordPress video product when the release needs a WooCommerce product page, a sale price, or website checkout. Avoid creating duplicate entries for the same release unless there is a clear reason and their categories/visibility are coordinated.

## 6. Categories and media browsing

Open **Categories** in the admin sidebar to create a category or edit its name and description. Category cards represent groupings used by media shelves and category pages. Existing categories and their media should be reused; changing a category should not require re-uploading the files.

The Reels category has an additional **Reels poster display** setting:

- **Use each video's setting** respects the poster preference saved on each video.
- **Use portrait posters for all Reels** forces portrait artwork for the Reels category.
- **Use landscape posters for all Reels** forces landscape artwork for the Reels category.

This is an admin category setting, not a control for visitors on the Reels page. It affects how Reels appear on media shelves and individual reel pages. Save the category after changing it.

The main media experience is at **View Media** (`/media`). It combines video shelves with a music playlist. A visitor can hover a video card on desktop to expand/play its preview; moving away stops the previous preview. On mobile, use the More Info action to open the preview/detail view. Video preview duration comes from the item's preview seconds. Use the More Info view to read the details or access the full media experience subject to membership rules.

Each category's **View all** route opens its own grid page with pagination (up to 50 media entries per page). `/media/audio` is the music-specific page: albums are shown in the main grid and individual tracks are in the side playlist. It paginates the music catalogue rather than mixing audio into the video grid. Album pages show the tracklist, details, credits, artwork, price, and purchase actions. Track and album pages use the product's visibility and preview/playback configuration.

### Change the community navigation

Open **Links** in the admin sidebar. This is a standalone admin page, not a dashboard tab. Each row has a link name, a destination, and two independent checkboxes:

- **Header** controls whether that link appears in the top navigation.
- **Sidebar** controls whether it appears in the side navigation.

Add a link to create another row, edit the name or destination in place, or choose **Remove** to remove that menu entry. Internal paths should begin with `/` (for example `/media/audio`). External destinations should use a secure `https://` address. Check the appropriate Header and/or Sidebar boxes, then choose **Save links**. The change controls navigation visibility; it does not create a new page or grant access to one.

## 7. Lovebox (Cameo-style services) in WordPress

Lovebox services are WooCommerce products with a custom presentation and booking flow. Manage them in WordPress, not in the community Add Media screen.

### Create or edit a service product

1. In WordPress, open **Products** and create/edit the service product.
2. Give it a clear title, product image, normal price, and sale price if there is a promotion. Put it in the **Lovebox** product category.
3. In Product data, open the **Lovebox** tab and enable the reusable Cameo-style service layout.
4. Set the **Headline**, **Delivery text**, **Profile name**, and **Profile role**. These control the service card/page copy; blank fields may use the product title or defaults.
5. Set **Reasons heading** to the wording that should appear above the occasion buttons (for example, “Reasons to get a video”).
6. Select the service **Profile image** from the media library.
7. Enter **About copy** and list **Occasions**, one per line. Only the occasions saved here should appear on the Lovebox service page and be carried into the booking submission. Use the exact wording you want customers to see; do not expect old hard-coded occasion labels to override this saved list.
8. Add service videos in the **Service videos** area. Add as many rows as needed, select each video and its poster, and provide a label if requested. Remove a row if that sample should no longer appear.
9. Save/update the product and open the displayed Service URL to check the result.

The product needs to be in the Lovebox category for the normal product URL to use the custom Lovebox route. The page's occasion buttons pass the selected occasion into booking. If a new reason/occasion does not appear, first check that the service is enabled, the product is in the Lovebox category, the occasion is one per line, and the product was updated. Then refresh the Lovebox page (a cache may need clearing if the host caches pages).

### Lovebox prices and bookings

Use WooCommerce's regular and sale price fields. The service page should show an ordinary shop-style price: the old price crossed out and the sale price beside it when a sale is active. Avoid adding duplicate price explanations to the product description. Customers choose a service/occasion and then book through the service checkout flow.

## 8. Membership plans

Open **Memberships** in the admin sidebar. The page lists each plan and its current WooCommerce price. Plan features, duration, display order, WooCommerce product ID, optional variation ID, and active state are managed here.

To add a plan, choose **Add New**, enter a clear name and unique code, a short description, duration in days, display order, WooCommerce product ID, optional variation ID, and one feature per line. Choose whether the plan is active, then create it. To edit an existing plan, change the fields on its card and choose **Save membership plan**.

The plan price is read from WooCommerce; it is not typed into the community form. The product/variation ID connects the displayed plan to what WooCommerce charges. Confirm those IDs against the intended WooCommerce product before making a plan active. Deactivating a plan removes it from new membership selection but should not be used as a substitute for checking a member's existing subscription.

Content access settings on videos and playback settings on music are separate: a video can be restricted to paid members/a specific plan, while a music release can offer a preview to free listeners and full playback to paid members. Ensure the plan is active and mapped correctly if a paid member is not receiving the expected access.

## 9. Prices, carts, and checkout

### Website shoppers

Website visitors see the normal WooCommerce product price. They use the product's website page and WooCommerce checkout. For Lovebox products, WooCommerce regular/sale pricing is displayed normally. The checkout is still WooCommerce, even when the product page uses World New styling.

### Community shoppers

Community members see the community price override when one is set; otherwise they see the normal WooCommerce price. Album and track purchase buttons add the relevant product to the WooCommerce cart or proceed to checkout. The community price is not just a label: the bridge sends the chosen community price context so checkout can use that amount for the community purchase. Always test a low-risk checkout in the appropriate signed-in state after changing prices, and confirm the order total before completing a real purchase.

The currency shown for World New music products is pounds sterling (£). If the currency or displayed amount looks wrong, check the WooCommerce store currency, the product regular/sale price, and any community override. Do not assume the price shown in one audience's view proves the other audience's override is correct.

### Safe price test checklist

1. Confirm normal WooCommerce price and sale price on the product.
2. Confirm the community override, if any, on the Music Store or relevant WordPress custom tab.
3. Open the public website view and confirm it shows the normal shop price.
4. Sign in as a community member and confirm it shows the community price or fallback price.
5. Add to cart and check the checkout total before completing the order.

## 10. Common checks when something is missing or not playing

### A track or album is missing

- Confirm the WordPress product is **Published**, not Draft or Pending.
- Confirm it is marked as a World New track/album in the correct custom Product data tab.
- Confirm the correct product category is selected (Track or Album as appropriate).
- Confirm the relevant Show on website / Show in community option is enabled.
- For the Netflix-style music list, check **Show in Netflix music playlist** for a track and the global playlist heading in Music Store.
- For a bundle album, confirm the child products are selected and ordered in **Bundled Products**. For a ZIP album, confirm the ZIP and track rows are saved.
- Refresh after saving. If it still does not appear, ask the site maintainer to check the WordPress/community connection.

### A track or video preview will not play

- Confirm the audio/video file or stream URL is valid and reachable by the browser.
- For WordPress music/video, check the WooCommerce downloadable file and any stream URL override.
- Confirm preview seconds are set in the relevant Tracks, Albums, or Videos settings, not in an unrelated product tab.
- For manually listed ZIP album tracks, confirm each row has a public web audio URL if that row should stream.
- Check membership state and playback mode. A free member may be limited to the preview by design.

### A video is in the wrong media section

- Check the selected category in the community media editor or the community category field in WordPress Product data → Videos.
- Make sure the product/entry is visible in the community and not hidden from public pages.
- For Reels, check the category-level poster rule and the individual video's selected poster.

### Lovebox shows the wrong buttons or text

- Confirm the product is enabled in its **Lovebox** tab and assigned to the Lovebox product category.
- Check the saved Reasons heading and one-occasion-per-line list.
- Check the current service product URL and reload the page after updating the product.
- If old text remains, the website may be showing a cached copy; ask the site maintainer to clear the relevant page cache.

### A group or topic is missing

- Confirm the group/topic was saved successfully.
- Check its visibility and whether the current viewer is allowed to see it.
- Check the saved display order; a group may be farther down the list rather than missing.
- Open the full Community page, not just the dashboard management tab.

### A cover or poster looks cropped

- Use the correct poster orientation: portrait artwork for portrait media, landscape artwork for wide media.
- Check the per-video poster preference and, for Reels, the category-wide override.
- For profile covers, use a wide image with important content near the middle because the cover is cropped to fit different screens.

## 11. Recommended publishing workflows

### Publish a song from start to finish

1. Prepare the finished audio file, artwork, title, artist, description, full duration, and preview cut.
2. In the community **Music Store**, choose **Add new track**, or create a WooCommerce product in WordPress and configure Product data → **Tracks**.
3. Set the regular website price, optional community override, preview seconds/window, playback mode, and visibility.
4. If WordPress is the starting point, configure its downloadable audio file. If the community Music Store is the starting point, save through the connected product flow.
5. Publish, check the Music Store row, then verify the track on `/media/audio` and (if selected) the playlist on `/media`.
6. Check the website product page and test the cart price separately from the community price.

### Publish an album from start to finish

1. Decide before creating it: individual track products (bundle) or one album ZIP (not individually sold tracks).
2. Prepare artwork, album title/artist, full description, release data, price, and ordered track details.
3. Create the album in the community Music Store or WordPress Products.
4. Configure visibility, playback, regular/community prices, and the selected package method.
5. For a bundle, verify each track product and its order. For a ZIP, upload the ZIP and add tracklist rows and any per-track stream URLs.
6. Publish/update, then verify the album page, track order, descriptions, price and buttons in the community and website.

### Publish a video from start to finish

1. Prepare the video, title, description, chosen category, preview cut, and portrait/landscape artwork.
2. For community media, use **Add Media** and select the category, visibility, membership plan if needed, playback source, posters, and preview time.
3. For a product customers can buy on WordPress, create a WooCommerce video product, add the downloadable video, then configure Product data → **Videos** and its community category/visibility/playback.
4. Save/publish and check the category page, media card hover preview, mobile More Info view, and purchase page if the item is sold.

### Publish a Lovebox service from start to finish

1. Create a WooCommerce service product with regular/sale pricing and add it to the Lovebox category.
2. Configure Product data → **Lovebox**, especially the occasion names, reason heading, About copy, profile image and sample videos.
3. Save/update and visit the Service URL.
4. Test an occasion button and confirm the selected wording reaches the booking form, then check the sale price and checkout total.

## Important distinction

This guide describes the controls currently exposed in the community admin and World New WordPress bridge. Product status, host upload limits, caches, payment gateways, and the live state of a particular product are controlled by the connected WordPress/WooCommerce installation. If a screen or control differs from this guide, take a screenshot and note the route/product being edited; the live site may have a different plugin version or permissions than the local project.
