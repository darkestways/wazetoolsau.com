// ==UserScript==
// @name            WME Send to Discord (Reloaded)
// @namespace       https://greasyfork.org/en/users/1558508-darkest-ways-waze
// @description     Script to send unlock/closures/Validations requests to Discord
// @version         2026.12.30.02
// @author          DarkestWays
// @match           *://*.waze.com/*editor*
// @exclude         *://*.waze.com/user/editor*
// @license         MIT/BSD/X11
// @connect         cdn.jsdelivr.net
// @connect         googleapis.com
// @connect         discord.com
// @connect         wazetoolsau.com
// @connect         *.wazetoolsau.com
// @require         https://greasyfork.org/scripts/24851-wazewrap/code/WazeWrap.js
// @require         https://cdn.jsdelivr.net/npm/@turf/turf@7/turf.min.js
// @require         https://wazetoolsau.com/wme-scripts/send-to-discord/dist/lib/wme-send-to-discord-reloaded-data.js
// @require         https://assets.wazetoolsau.com/wme-send-to-discord/lib/discord-markdown.min.js
// @grant           GM_info
// @grant           GM_xmlhttpRequest
// @grant           unsafeWindow
// @icon            data:image/png;base64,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
// @homepageURL     https://wazetoolsau.com/wme-scripts/send-to-discord/
// @downloadURL     https://wazetoolsau.com/wme-scripts/send-to-discord/dist/wme-send-to-discord-reloaded.user.js
// @updateURL       https://wazetoolsau.com/wme-scripts/send-to-discord/dist/wme-send-to-discord-reloaded.meta.js
// ==/UserScript==

/* eslint-disable no-redeclare */
/* global $ */
/* global WazeWrap */
/* global I18n */
/* global discordMarkdown */
/* global getWmeSdk */
/* global unsafeWindow */
/* global turf */
/* global SHEETS_API */
/* global SUPPORTED_LANG */
/* global COUNTRY_DB */
/* global COUNTRY_EMOJI_DB */
/* global COUNTRY_LOCKS_DB */
/* global STATE_DB */
/* global LANG_DB */
/* global SERVER_DB */
/* global trustedTypes */
/* eslint-enable no-redeclare */

/*
 * To use WME SDK types/interfaces that aren't normally supported in JSDoc:
 *
 * `\/** @param {import('wme-sdk-typings').WmeSDK} *\/`
 *
 */
'use strict';

/*
 * This version of the script is based on last available version of WME Send to Discord (2024.01.14.01), available from
 * https://www.waze-austria.at/index.php/wme-erweiterungen/wme-send-to-discord
 * Old defunct script (while the link is active): https://wms.kbox.at/WME_Send_to_Discord.user.js
 * Previous Author (until v2024.01.14.01): g1220k
 *
 * Old version of this script was based on the code from "WME Send to Slack".
 * Thanks for the great work to the authors of the original script: Tunisiano18
 * (https://github.com/tunisiano187/WME-send-to-slack)
 */
const _WHATS_NEW_LIST = { // New in this version
    '2023.01.08.01': 'Initial Version',
    '2023.01.08.02': 'Added channel for CH',
    '2023.01.09.01': 'Added channel for DE',
    '2023.01.10.01': 'Added DEV cannel and reason for validations',
    '2023.01.10.02': 'Bug fix',
    '2023.01.13.02': 'Bug fix venues to forum channel; added AU Test config',
    '2023.01.13.03': 'Bug fix',
    '2023.01.14.01': 'Added channel for AU',
    '2023.01.14.02': 'Minor changes',
    '2023.01.16.01': 'New Icons; Disabled Web preview',
    '2023.01.17.01': 'Bug fix',
    '2023.02.05.01': 'Bug fix',
    '2023.06.04.01': 'Update for new WME Version. Known bug: Validation icon is still missing',
    '2023.07.13.01': 'Update for new WME Version. Known bug: Validation icon is still missing',
    '2023.07.22.01': '<b>FIX:</b><br>- Removed profile link preview.<br>- Validation icon is back again.<br>- The lock level of the permalink is recognised and applied correctly again',
    '2023.07.25.03': 'Added channel for QA',
    '2023.08.02.01': 'Update for new WME Version.',
    '2023.08.03.01': 'Update for old and new WME Version.',
    '2023.12.10.01': 'Fix of validation icon position.',
    '2024.01.14.01': 'Adjustments to the new beta WME.',
    '2026.06.08.01': 'Partial migration to WME SDK.',
    '2026.06.09.03': 'Fix bugs related to WME SDK migration, closure/lock workflow.',
    '2026.06.10.03': '<b>Fixes:</b><ul><li>Fix incorrect permalink for selected features</li><li>Code clean-up, spelling fixes, and</li><li>Add more SDK support</li></ul>',
    '2026.06.10.04': '<b>Fixes:</b><ul><li>Fix linting errors</li></ul>',
    '2026.06.11.01': '<b>Fixes:</b><ul><li>Fix console logging</li></ul>',
    '2026.09.05.01': '<b>New Feature:</b><ul><li>Use modal dialog box to get user input</li><li>Validate and show preview of the message before sending to Discord</li><li>Major code refactoring</li></ul>',
    '2026.09.05.02': '<b>Fixes:</b><ul><li>Fix bug in string sanitisation and prevent URL previews in Discord</li><li>Show script name and version in the modal footer</li><li>Automatically focus reason field when modal is shown</li></ul>',
    '2026.09.05.03': '<b>Fixes:</b><ul><li>Minor improvements to editor URL used in Discord</li></ul>',
    '2026.09.06.01': '<b>Fixes:</b><ul><li>Migrate Settings tab to WME SDK</li></ul>',
    '2026.09.06.02': '<b>Fixes:</b><ul><li>Add Debug mode to Settings tab</li></ul>',
    '2026.09.06.03': '<b>Fixes:</b><ul><li>Minor improvements and bug fixes</li></ul>',
    '2026.09.07.01': '<b>Fixes:</b><ul><li>Fix bug in showing script updates. Now shows all update messages since last installed version.</li></ul>',
    '2026.09.07.02': '<b>Changes:</b><ul><li>Change icons for closures to use FontAwesome icons instead of images.</li></ul>',
    '2026.09.08.01': '<b>New Feature:</b><ul><li>Show venue name and map comment subject in Discord messages.</li></ul>',
    '2026.09.11.01': '<b>Changes:</b><ul><li>Fix editor icons for ranks 1-6 using self-hosted images.</li><li>General code clean-up</li></ul>',
    '2026.09.11.02': '<b>Changes:</b><ul><li>General code clean-up</li></ul>',
    '2026.09.11.03': '<b>Changes:</b><ul><li>Migrate to WME SDK <i>"wme-selection-changed"</i> event for adding action icons which reduces script response time and improves performance.</li><li>More code modularisation to make adding new features easier</li></ul>',
    '2026.09.11.04': '<b>Changes:</b><ul><li>Rename script to WME Send to Discord (Reloaded)</li></ul>',
    '2026.09.11.05': '<b>Changes:</b><ul><li>More WME SDK Migrations</li></ul>',
    '2026.09.11.06': '<b>Changes:</b><ul><li>WME SDK Migration Complete</li><li>Code clean-up</li></ul>',
    '2026.09.17.01': '<b>Fixes:</b><ul><li>Fix bug where duplicate icons were being created, if URL had segment IDs</li><li>Code clean-up</li></ul>',
    '2026.09.17.02': '<b>Changes:</b><ul><li>Code clean-up</li></ul>',
    '2026.09.17.03': '<b>Changes:</b><ul><li>Move library code to externally required script</li></ul>',
    '2026.09.17.04': '<b>Changes:</b><ul><li>Colour coded log messages based on severity</li></ul>',
    '2026.09.21.01': '<b>New Feature(s):</b><ul><li>Request adding a new Permanent Hazard at a given location (centre of the map or Point-style Map Notes)</li><li><b>NOTE:</b>Please check and update your settings</li></ul>',
    '2026.09.22.01': '<b>Bug Fix(es):</b><ul><li>Fixed issue with Country/State selection changes not updating server configuration correctly</li></ul>',
    '2026.09.22.02': '<b>Changes:</b><ul><li>Minor quality of life changes - In Debug mode show updated channel info on Country/State change</li></ul>',
    '2026.09.23.01': '<b>Changes:</b><ul><li>Minor quality of life changes</li></ul>',
    '2026.09.26.01': '<b>New Features(s):</b><ul><li>New City Seeding request - For segments without a City and no Alternate addresses, a request can be sent to relevant channels</li><li>General code clean-up and fixes</li></ul>',
    '2026.09.26.02': '<b>Change(s):</b><ul><li>Handle edit and undo events to show/hide city seeding icons</li></ul>',
    '2026.10.03.01': '<b>New Feature(s):</b><ul><li>New Satellite Imagery request - On an area-style map note, covering the affected area, a request can be sent to relevant channels</li><li>For certain types of requests, one can now autozoom to the selected feature.</li><li>AutoZoom can be enabled/disabled under Settings (disabled by default)</li></ul><b>Bug Fix(es):</b><ul><li>Fix formatting for lock/unlock requests</li></ul>',
    '2026.10.06.01': '<b>Bug Fix(es):</b><ul><li>Correctly show/hide City Seeding icons on address updates</li></ul>',
    '2026.10.06.02': '<b>Bug Fix(es):</b><ul><li>Correctly show/hide City Seeding icons on missing address</li></ul>',
    '2026.10.08.01': '<b>Change(s):</b><ul><li>Migrate script and lib to GitHub Pages and assets to new location</li></ul>',
    '2026.10.10.01': '<b>Change(s):</b><ul><li>Update script homepage URL in Discord message</li></ul>',
    '2026.10.12.01': "<b>New Feature(s):</b><ul><li>Regenerate Road Shields Request - For segments, if a user's rank is below the required rank for generating Shields, a request can be sent to relevant channels</li></ul>",
    '2026.10.17.01': "<b>Change(s):</b><ul><li>Add link to script homepage under settings tab</li></ul>",
    '2026.10.19.01': "<b>Change(s):</b><ul><li>Add compatibility with <a href=\"https://greasyfork.org/scripts/599569\">WME Studio script</a></li></ul>",
    '2026.11.23.01': "<b>New Feature(s):</b><ul><li>Show common street name for selected segments in Discord messages</li></ul><b>Bug Fix(es):</b><ul><li>Action icons for Map Comments were not showing because WME changed the HTML structure</li><li>City Seeding icon padding was incorrect when multiple segments were selected</li></ul>",
    '2026.11.25.01': "<b>New Feature(s):</b><ul><li>Added support for monitoring for script updates</li></ul><b>Bug Fix(es):</b><ul><li>Fix issue with some icons getting duplicated when selecting segments or map comments</li></ul>",
    '2026.11.25.02': "<b>Bug Fix(es):</b><ul><li>Fix issue with city seeding icon getting duplicated when selecting segments</li></ul>",
    '2026.11.26.01': "<b>New Feature(s):</b><ul><li>Show real preview of Discord messages, with fallback to Discord Markdown in plain-text.</li></ul><b>Bug Fix(es):</b><ul><li>Fix issue with footer info formatting</li></ul>",
    '2026.11.27.01': "<b>New Feature(s):</b><ul><li>Show bot APP tag in preview, just like Discord</li><li>Show a link under settings tab if new version is available.</li></ul>",
    '2026.11.28.01': "<b>Change(s):</b><ul><li>Update styling for preview</li></ul>",
    '2026.12.04.01': "<b>Change(s):</b><ul><li>Add missing Font Awesome icons</li></ul>",
    '2026.12.09.01': "<b>Change(s):</b><ul><li>Permalinks now use the WME SDK permalink (includes any selected issue)</li></ul>",
    '2026.12.10.01': "<b>New Feature(s):</b><ul><li>Add a close button to the request dialog box, which doesn't trigger the annoying warning message</li></ul>",
    '2026.12.11.01': "<b>New Feature(s):</b><ul><li>Automatically selects best Discord Country/State channel for current location, falling back to user's selection in Settings</li></ul>",
    '2026.12.12.01': "<b>New Feature(s):</b><ul><li>Requests for accepting/rejecting URs can now be made too (if it is outside the editor's Editable Area)</li></ul>",
    '2026.12.14.01': "<b>New Feature(s):</b><ul><li>Requests for accepting/rejecting ESs can now be made (if an ES is outside the editor's Editable Area or requires a higher ranked Editor)</li></ul>",
    '2026.12.16.01': "<b>Change(s):</b><ul><li>Handle House Numbers in ESs when computing required editor rank</li></ul>",
    '2026.12.17.01': "<b>New Feature(s):</b><ul><li>Add an emoji picker for inserting emojis into Discord messages</li></ul><b>Change(s):</b><ul><li>Fix auto-zooming issues with UR actions</li></ul>",
    '2026.12.17.02': "<b>New Feature(s):</b><ul><li>Custom Discord server emojis are now rendered in preview and sent to the server</li></ul>",
    '2026.12.21.01': "<b>Bug Fix(es):</b><ul><li>Ensure WME URLs are for production servers</li><li>Fix icons not showing for segments because of Waze's early Christmas gift a.k.a. HTML structure changes</li></ul>",
    '2026.12.22.01': "<b>Bug Fix(es):</b><ul><li>Sanitise WME URLs: Do not include UR/ES parameters for an unrelated action.</li></ul>",
    '2026.12.22.02': "<b>Change(s):</b><ul><li>Show a venue's localised category in preview and Discord messages</li></ul>",
    '2026.12.30.01': "<b>Change(s):</b><ul><li>Better keyboard navigation of the request dialog box</li><li>Fix bug where icons in ES/UR panel disappeared after a save</li></ul>",
    '2026.12.30.02': "<b>Change(s):</b><ul><li>Switch to the WME SDK's async mode</li><li>Fix map comment icons not being re-added after a save</li></ul>",
};

// Var declaration
const SCRIPT_NAME = GM_info.script.name;
const SCRIPT_VERSION = GM_info.script.version;
const SCRIPT_ID = 'wme-send-to-discord-reloaded';
const SCRIPT_SHORTNAME = 'WME-STD';
const SCRIPT_URL = GM_info.script.homepage;
const SCRIPT_DOWNLOAD_URL = GM_info.script.downloadURL;
const SCRIPT_UPDATE_URL = GM_info.script.updateURL;
const AUTHOR_URL = "https://www.waze.com/discuss/u/DarkestWays/summary";
const WME_HOSTS = {
    beta: 'beta.waze.com',
    prod: 'www.waze.com',
    prod_alt: 'waze.com',
};
const PARENT_EDIT_PANEL_ID = 'edit-panel';

/*
 * Icons for editor ranks - Shown in Discord messages as profile image for the bot.
 */
const EDITOR_RANK_ICONS = {
    1: "https://assets.wazetoolsau.com/wme-send-to-discord/assets/images/L1-2d566b180023a915b5ef.png",
    2: "https://assets.wazetoolsau.com/wme-send-to-discord/assets/images/L2-4ac9a43269b401094ba0.png",
    3: "https://assets.wazetoolsau.com/wme-send-to-discord/assets/images/L3-afdd75587143d1a9de0a.png",
    4: "https://assets.wazetoolsau.com/wme-send-to-discord/assets/images/L4-294df458e118177f72a0.png",
    5: "https://assets.wazetoolsau.com/wme-send-to-discord/assets/images/L5-20671bc18b98128ba3e9.png",
    6: "https://assets.wazetoolsau.com/wme-send-to-discord/assets/images/L6-76f995542d507ca58365.png",
    7: "https://web-assets.waze.com/discuss/prod/original/3X/1/b/1ba208954aff840d1efaed742dde215525667162.png",
};

/*
* Types of supported Selected Features in WME SDK:
*/
const FEATURES = {
    segment: "segment",
    venue: "venue",
    map_comment: "mapComment",
};
const FEATURE_EDITOR_SELECTORS = {
    segment: 'div[class^="segmentFeatureEditor"]',
    venue: 'div.venue-feature-editor',
    map_comment: 'div[class^="featureEditor"]',
    // big_junction: 'div.big-junction sidebar-column',
    // permanent_hazard: 'div.permanent-hazard-feature-editor'
};
const EDIT_SECTION_SELECTORS = {
    lock_levels: 'div.lock-edit-view',
    closures: 'div[class^="closuresList"]',
    alt_streets_label: 'div.alt-streets-control wz-label',
    map_comment_header: 'div[class^="featureEditor"] > wz-section-header',
};
const WME_ROAD_TYPES = {
    ALLEY: 22,
    FERRY: 15,
    FREEWAY: 3,
    MAJOR_HIGHWAY: 6,
    MINOR_HIGHWAY: 7,
    OFF_ROAD: 8,
    PARKING_LOT_ROAD: 20,
    PEDESTRIAN_BOARDWALK: 10,
    PRIMARY_STREET: 2,
    PRIVATE_ROAD: 17,
    RAILROAD: 18,
    RAMP: 4,
    RUNWAY_TAXIWAY: 19,
    STAIRWAY: 16,
    STREET: 1,
    WALKING_TRAIL: 5,
    WALKWAY: 9,
};
const ACTIONS = {
    unlock: "Unlock",
    lock: "Lock",
    validation: "Validation",
    closure: "Closure",
    open: "Open",
    settings: "Settings",
    hazard: "Permanent-Hazard",
    sat_images: "New-Satellite-Image",
    city_seeding: "City-Seeding",
    shields: "Road-Shields",
    mur_solved: "UR-Solved", // WME now calls this MapUpdateRequest, instead of UR
    mur_rejected: "UR-Not-Identified", // WME now calls this MapUpdateRequest, instead of UR
    es_accept: "ES-Accept", // Edit Suggestion Accepted
    es_reject: "ES-Reject", // Edit Suggestion Rejected
};
const ACTION_LOCALES = {};
/**
 * @type {Object.<string, import('wme-sdk-typings').ZoomLevel>}
 */
const ACTION_MIN_ZOOM = {
    [FEATURES.venue]: 17,  // Minimum zoom level for venues should be 17
    [ACTIONS.hazard]: 20, // Better visibility for hazards at zoom level 20
    [ACTIONS.sat_images]: 15, // Better visibility for satellite images at zoom level 15
    [ACTIONS.city_seeding]: 16, // Street Segments can only be selected at zoom level 16 or higher
    [ACTIONS.shields]: 16, // Street Segments can only be selected at zoom level 16 or higher
};
/**
 * @type {Object.<string, import('wme-sdk-typings').ZoomLevel>}
 */
const ACTION_MAX_ZOOM = {
    [ACTIONS.es_accept]: 17, // Better visibility of objects on map
    [ACTIONS.es_reject]: 17, // Better visibility of objects on map
    [ACTIONS.mur_solved]: 17, // Better visibility of objects on map
    [ACTIONS.mur_rejected]: 17, // Better visibility of objects on map
};
/**
 * Minimum editor rank (0-based; L1 = 0) required to act on a request, per action.
 * @type {Object.<string, import('wme-sdk-typings').UserRank>}
 */
const ACTION_MIN_RANK = {
    [ACTIONS.closure]: 2,
    [ACTIONS.open]: 2,
    [ACTIONS.hazard]: 1,
    [ACTIONS.city_seeding]: 3,
    [ACTIONS.sat_images]: 4,
    [ACTIONS.shields]: 3,
    [ACTIONS.mur_solved]: 1,
    [ACTIONS.mur_rejected]: 1,
    [ACTIONS.es_accept]: 0, // Editors can moderate ES up to their own level in their EA
    [ACTIONS.es_reject]: 0, // Editors can moderate ES up to their own level in their EA
};

/*
 * Types of supported Issue Tracker types in WME SDK:
 */
const ISSUE_TYPES = {
    edit_suggestion: "editSuggestion",
    map_problem: "mapProblem",
    map_update_request: "mapUpdateRequest",
    // place_update_request: "placeUpdateRequest", // Unavailable in WME SDK as of v2.382-8
};
/*
 * Selectors for Issue Tracker panels in WME SDK:
 */
const ISSUE_PANEL_SELECTORS = {
    // map_problem: '#ISSUE_WINDOW_MAP_PROBLEM', // Not in use
    map_update_request: '#ISSUE_WINDOW_UPDATE_REQUEST',
    // place_update_request: '#ISSUE_WINDOW_PLACE_UPDATE_REQUEST', // Not in use, since WME SDK doesn't support this type of issue
    edit_suggestion: '#ISSUE_WINDOW_MAP_SUGGESTION',
}
const ES_STATUS = {
    accepted: "ACCEPTED",
    awaiting_removal: "AWAITING_REMOVAL",
    closed_mixed: "CLOSED_MIXED",
    open: "OPEN",
    open_and_closed: "OPEN_AND_CLOSED",
    rejected: "REJECTED",
    rejected_appealable: "REJECTED_APPEALABLE",
}
/*
 * Actions that target the open Issue Tracker item (rather than a selected map feature).
 */
const ISSUE_ACTION_TYPES = {
    [ACTIONS.mur_solved]: ISSUE_TYPES.map_update_request,
    [ACTIONS.mur_rejected]: ISSUE_TYPES.map_update_request,
    [ACTIONS.es_accept]: ISSUE_TYPES.edit_suggestion,
    [ACTIONS.es_reject]: ISSUE_TYPES.edit_suggestion,
};
const ISSUE_TYPE_LOCALES = {};
const ISSUE_SUBTYPES = {
    [ISSUE_TYPES.map_update_request]: {
        blocked_road: "BLOCKED_ROAD",
        incorrect_address: "INCORRECT_ADDRESS",
        incorrect_general_error: "INCORRECT_GENERAL_ERROR",
        incorrect_junction: "INCORRECT_JUNCTION",
        incorrect_missing_roundabout: "INCORRECT_MISSING_ROUNDABOUT",
        incorrect_route: "INCORRECT_ROUTE",
        incorrect_turn: "INCORRECT_TURN",
        missing_bridge_overpass: "MISSING_BRIDGE_OVERPASS",
        missing_exit: "MISSING_EXIT",
        missing_road: "MISSING_ROAD",
        turn_not_allowed: "TURN_NOT_ALLOWED",
        wrong_driving_directions: "WRONG_DRIVING_DIRECTIONS",
    }
}
const ISSUE_SUBTYPE_LOCALES = {
    [ISSUE_TYPES.map_update_request]: {},
    [ISSUE_TYPES.edit_suggestion]: {},
    [ISSUE_TYPES.map_problem]: {},
};
/*
 * Cache for Edit Suggestion lock rank, to avoid repeated API calls for the same ES ID
 */
const ES_LOCK_RANKS_CACHE = new Map();

const SAT_IMAGES_REASONS = {
    reason_a: "Sat_Img_Reason_A",
    reason_b: "Sat_Img_Reason_B",
    reason_c: "Sat_Img_Reason_C",
    reason_d: "Sat_Img_Reason_D",
}
const SAT_IMAGES_FRESHNESS = {
    t_1y: "Sat_Img_Freshness_1Y",
    t_6m: "Sat_Img_Freshness_6M",
    t_1m: "Sat_Img_Freshness_1M",
    t_1w: "Sat_Img_Freshness_1W",
}
const SAT_IMAGES_REASONS_LOCALES = {};
const SAT_IMAGES_FRESHNESS_LOCALES = {};

const SERVERS = {
    discord: "discord", // Only Discord is supported for now.
    slack: "slack",
    google: "gform",
    telegram: "telegram"
};
const CHANNELS = {
    forum: "forum",
    editing: "editing",
    closures: "closures",
    sat_images: "sat_images",
    city_seeding: "city_seeding",
};
const KEYS_IDS = {
    WMESTDCountry: "WMESTDCountry",
    WMESTDState: "WMESTDState",
    WMESTDServer: "WMESTDServer",
    WMESTDAutoSelectServer: "WMESTDAutoSelectServer",
    WMESTDLanguage: "WMESTDLanguage",
    WMESTDChannel: "WMESTDChannel", // Never used?
    WMESTDLockContainer: "WMESTDLockContainer",
    WMESTDLock: "WMESTDLock",
    WMESTDUnlock: "WMESTDUnlock",
    WMESTDRequestModal: "WMESTDRequestModal",
    WMESTDClosures: "WMESTDClosures",
    WMESTDValidation: "WMESTDValidation",
    WMESTDPHazard: "WMESTDPHazard",
    WMESTDSatImages: "WMESTDSatImages",
    WMESTDAltStreetsLabelContainer: "WMESTDAltStreetsLabelContainer",
    WMESTDCitySeeding: "WMESTDCitySeeding",
    WMESTDShields: "WMESTDShields",
    WMESTDSettings: "WMESTDSettings",
    WMESTDDebug: "WMESTDDebug",
    WMESTDVersion: "WMESTDVersion",
    WMESTDIconPrefix: "WMESTDIconPrefix",
    WMESTDLangAlert: "WMESTDLangAlert",
    WMESTDAutoZoom: "WMESTDAutoZoom",
    WMESTDMurIconContainer: "WMESTDMurIconContainer",
    WMESTDMurSolved: "WMESTDMurSolved",
    WMESTDMurRejected: "WMESTDMurRejected",
    WMESTDESIconContainer: "WMESTDEditSuggestionIconContainer",
    WMESTDESAccept: "WMESTDEditSuggestionAccept",
    WMESTDESReject: "WMESTDEditSuggestionReject",
};

// Icons in variables
const ICON_HEIGHT = "1.75rem";
const ISSUE_PANEL_ICON_HEIGHT = "1.25rem";
const ICON_SRC = { // TODO: Consider using localisation strings for titles
    discord: {title: "Discord", src: "data:image/png;base64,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"},
    hazard: {title: "Permanent Hazard", src: "https://web-assets.waze.com/webapps/wme/v2.367-2-g5ef3c024df-20260904145909-production/font/3a07ab5904003127/hazard.svg"},
    ph_camera: {title: "Camera", src: "https://web-assets.waze.com/waze-web-icons/v19.5.0/colorful-svg/speed-camera.svg"},
    ph_nb: {title: "Narrow Bridge", src: "https://web-assets.waze.com/waze-web-icons/v19.5.0/colorful-svg/narrow-bridge.svg"},
    ph_rc: {title: "Raised Crossing", src: "https://web-assets.waze.com/waze-web-icons/v19.5.0/colorful-svg/raised-crosswalk.svg"},
    ph_r_xng: {title: "Railway Crossing", src: "https://web-assets.waze.com/waze-web-icons/v19.5.0/colorful-svg/railway-crossing.svg"},
    ph_sb: {title: "Speed Bump", src: "https://web-assets.waze.com/waze-web-icons/v19.5.0/colorful-svg/speed-bumps.svg"},
    ph_sc: {title: "Sharp Curve", src: "https://web-assets.waze.com/waze-web-icons/v19.5.0/colorful-svg/sharp-curve-ahead.svg"},
    ph_sz: {title: "School Zone", src: "https://web-assets.waze.com/waze-web-icons/v19.5.0/colorful-svg/school-zone.svg"},
    ph_tl: {title: "Traffic Lights", src: "https://web-assets.waze.com/waze-web-icons/v19.5.0/colorful-svg/traffic-light.svg"},
}
// <i class="fa fa-ban"    style="color:#800000; font-size: ${ICON_HEIGHT};"></i>
const ACTION_ICONS = {
    [ACTIONS.unlock]: `<button id="${KEYS_IDS.WMESTDIconPrefix}-${ACTIONS.unlock}" class="${ACTIONS.unlock}" style="border:none; background-color: transparent; display: flex; align-items: center;" title="Ask for ${ACTIONS.unlock}"><i class="fa fa-unlock" style="color:#008000; font-size: ${ICON_HEIGHT};"></i></button>`,
    [ACTIONS.lock]: `<button id="${KEYS_IDS.WMESTDIconPrefix}-${ACTIONS.lock}" class="${ACTIONS.lock}" style="border:none; background-color: transparent; display: flex; align-items: center;" title="Ask for ${ACTIONS.lock}"><i class="fa fa-lock" style="color:#FF0000; font-size: ${ICON_HEIGHT};"></i></button>`,
    [ACTIONS.open]: `<button id="${KEYS_IDS.WMESTDIconPrefix}-${ACTIONS.open}" class="${ACTIONS.open}" style="border:none; background-color: transparent; display: flex; align-items: center;" title="Ask for ${ACTIONS.open}"><i class="fa fa-road" style="color:#008000; font-size: ${ICON_HEIGHT};"></i></button>`,
    [ACTIONS.closure]: `<button id="${KEYS_IDS.WMESTDIconPrefix}-${ACTIONS.closure}" class="${ACTIONS.closure}" style="border:none; background-color: transparent; display: flex; align-items: center;" title="Ask for ${ACTIONS.closure}"><span class="fa fa-stack"><i class="fa fa-road fa-stack-2x" style="color:#708090; font-size: ${ICON_HEIGHT};"></i><i class="fa fa-ban fa-stack-2x" style="color: #800000; font-size: ${ICON_HEIGHT};"></i></span></button>`,
    [ACTIONS.hazard]: `<button id="${KEYS_IDS.WMESTDIconPrefix}-${ACTIONS.hazard}" class="${ACTIONS.hazard}" style="border:none; background-color: transparent; display: flex; align-items: center;" title="Ask for ${ACTIONS.hazard}"><i class="fa fa-exclamation-triangle" style="color: #F8A002; font-size: ${ICON_HEIGHT};"></i></button>`,
    [ACTIONS.sat_images]: `<button id="${KEYS_IDS.WMESTDIconPrefix}-${ACTIONS.sat_images}" class="${ACTIONS.sat_images}" style="border:none; background-color: transparent; display: flex; align-items: center;" title="Ask for ${ACTIONS.sat_images}"><i class="fa fas fa-satellite" style="color:#105AFC; font-size: ${ICON_HEIGHT};"></i></button>`,
    [ACTIONS.city_seeding]: `<button id="${KEYS_IDS.WMESTDIconPrefix}-${ACTIONS.city_seeding}" class="${ACTIONS.city_seeding}" style="border:none; background-color: transparent; display: flex; align-items: center;" title="Ask for ${ACTIONS.city_seeding}"><i class="fa fas fa-seedling" style="color:#8F4204; font-size: ${ICON_HEIGHT};"></i></button>`,
    [ACTIONS.shields]: `<button id="${KEYS_IDS.WMESTDIconPrefix}-${ACTIONS.shields}" class="${ACTIONS.shields}" style="border:none; background-color: transparent; display: flex; align-items: center;" title="Ask for ${ACTIONS.shields}"><i class="fa fas fa-shield-alt" style="color:#04BB07; font-size: ${ICON_HEIGHT};"></i></button>`,
    [ACTIONS.mur_solved]: `<button id="${KEYS_IDS.WMESTDIconPrefix}-${ACTIONS.mur_solved}" class="${ACTIONS.mur_solved}" style="border:none; background-color: transparent; display: flex; align-items: center;" title="Ask for marking ${ACTIONS.mur_solved}"><i class="fa fas fa-user-check" style="color:#008000; font-size: ${ISSUE_PANEL_ICON_HEIGHT};"></i></button>`,
    [ACTIONS.mur_rejected]: `<button id="${KEYS_IDS.WMESTDIconPrefix}-${ACTIONS.mur_rejected}" class="${ACTIONS.mur_rejected}" style="border:none; background-color: transparent; display: flex; align-items: center;" title="Ask for marking ${ACTIONS.mur_rejected}"><i class="fa fas fa-user-minus" style="color:#C30000; font-size: ${ISSUE_PANEL_ICON_HEIGHT};"></i></button>`,
    [ACTIONS.es_accept]: `<button id="${KEYS_IDS.WMESTDIconPrefix}-${ACTIONS.es_accept}" class="${ACTIONS.es_accept}" style="border:none; background-color: transparent; display: flex; align-items: center;" title="Ask for ${ACTIONS.es_accept}"><i class="fa fas fa-check-double" style="color:#008000; font-size: ${ISSUE_PANEL_ICON_HEIGHT};"></i></button>`,
    [ACTIONS.es_reject]: `<button id="${KEYS_IDS.WMESTDIconPrefix}-${ACTIONS.es_reject}" class="${ACTIONS.es_reject}" style="border:none; background-color: transparent; display: flex; align-items: center;" title="Ask for ${ACTIONS.es_reject}"><i class="fa fas fa-xmarks-lines" style="color:#C30000; font-size: ${ISSUE_PANEL_ICON_HEIGHT};"></i></button>`,
}
const I_SETTINGS= `<img id="${KEYS_IDS.WMESTDIconPrefix}-${KEYS_IDS.WMESTDSettings}" title="${SCRIPT_NAME} (${SCRIPT_VERSION}) ${ACTIONS.settings}" alt="${SCRIPT_NAME} ${ACTIONS.settings} icon" style="height: 2em;" src="${ICON_SRC.discord.src}" />`;
// const I_VALIDATION = `<button id="${KEYS_IDS.WMESTDIconPrefix}-${ACTIONS.validation}" class="${ACTIONS.validation}" style="border:none; background-color: transparent;"     title="Ask for ${ACTIONS.validation}"        ><i class="fa fa-check"  style="color:#000000; font-size: ${ICON_HEIGHT};"></i></button>`;

let DEBUG = localStorage.getItem(KEYS_IDS.WMESTDDebug) === "true";
let autoZoom = localStorage.getItem(KEYS_IDS.WMESTDAutoZoom) === "true";
let autoSelectServer = localStorage.getItem(KEYS_IDS.WMESTDAutoSelectServer) === "true";

/** @type {import('wme-sdk-typings').AsyncWmeSDK} */
let wmeSdk = null;
let editPanelObserver = null;
let editPanelGeneration = 0;
let issuePanelObserver = null;
/** @type {{id: (string|number), type: import('wme-sdk-typings').IssueTrackerType, summary: string, lockRanks: import('wme-sdk-typings').UserRank[]} | null} The Issue Tracker item whose panel was opened last. */
let activeIssue = null;
// 0-indexed rank of the user, -1 if not logged in (UserRank from WME is only 1-6)
let userRank = -1;
// Default username, if not logged in
let userName = "Unknown";
// By default, navigate to one's own account
let userProfileUrl = "https://www.waze.com/account/";
/**
 * All the Polygons where a user can make edits (driven or managed)
 * @type {import('wme-sdk-typings').UserEditableArea[]}
 */
let userEditableAreas = [];
let wmeVenueCategories = null;

let actionsLoaded = false;
let neededParams = {
    WMESTDCountry: "",
    WMESTDState: "",
    WMESTDServer: "",
};

let translationsInfo = []

const wmeGETparams = new URLSearchParams(document.location.search.substring(1));
const wmeStdTo = wmeGETparams.get('wmestdto')

const UNICODE_EMOJI_URL = "https://cdn.jsdelivr.net/npm/unicode-emoji-json@0.6.0/data-by-group.json";
const EMOJI_GROUP_ICONS = {
    "Smileys & Emotion": "😀", // Unicode character here which may not display in some editors
    "People & Body": "👋", // Unicode character here which may not display in some editors
    "Animals & Nature": "🐻", // Unicode character here which may not display in some editors
    "Food & Drink": "🍔", // Unicode character here which may not display in some editors
    "Travel & Places": "🚗", // Unicode character here which may not display in some editors
    "Activities": "⚽", // Unicode character here which may not display in some editors
    "Objects": "💡", // Unicode character here which may not display in some editors
    "Symbols": "🔣", // Unicode character here which may not display in some editors
    "Flags": "🏁", // Unicode character here which may not display in some editors
};
let cachedEmojiGroups = null;
let customDiscordParser = null;
let customDiscordHtmlOutput = null;

// Whether a request for currently selected objects has been sent to Discord; This gets reset when the selection changes (via mutation observer)
let requestSent= false;

// ====================================================================================================================

/* eslint-disable no-console */
// Send easily logs into the console
const LOG = {
    _log: (message, msg_type = 'INFO', colour = '#029918') => {
        const logPrefix = `[${SCRIPT_SHORTNAME} (${SCRIPT_VERSION})]: `
        const msg = (typeof message === 'string') ? message : JSON.stringify(message, null, 2);
        console.log(`${logPrefix}%c${msg_type}: ${msg}`, `color:${colour}`);

    },
    info: (message) => LOG._log(message),
    warn: (message) => LOG._log(message, 'WARN', '#FF4500'),
    error: (message) => LOG._log(message, 'ERROR', '#FF0000'),
    debug: (message) => DEBUG ? LOG._log(message, 'DEBUG', '#4F8CC2') : null,
};
/* eslint-enable no-console */

/**
 * LocalStorage wrapper for getting and setting JSON objects
 * @type {{get: function(*): (any|null|undefined), set: function(*, *): void, remove: function(*): void}}
 */
const LS = {
    get: (key) => {
        try {
            return JSON.parse(localStorage.getItem(key));
        } catch (e) {
            LOG.error(`Error parsing localStorage key "${key}": ${e}`);
            return null;
        }
    },
    set: (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            LOG.error(`Error setting localStorage key "${key}": ${e}`);
        }
    },
    remove: (key) => {
        try {
            localStorage.removeItem(key);
        } catch (e) {
            LOG.error(`Error removing localStorage key "${key}": ${e}`);
        }
    }
};

const TRUSTED_TYPE_POLICY = trustedTypes.createPolicy(`${SCRIPT_ID}-policy`, {
    createHTML: (input) => input,
    createScript: (input) => input,
    createScriptURL: (input) => input,
});

// Convert RGB colour to HEX
function rgb2hex(color) {
    const match = color.match(
        /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})(?:\s*,\s*([01]?\.?\d+))?\s*\)$/i
    );
    if (!match) return "#AAAAAA"; // Return grey if the input is not a valid RGB(A) colour

    const toHex = (n) => Math.max(0, Math.min(255, Number(n))).toString(16).padStart(2, "0");

    const r = toHex(match[1]);
    const g = toHex(match[2]);
    const b = toHex(match[3]);

    return `#${r}${g}${b}`;
}

// Sanitise a string
function sanitiseString(str) {
    if (typeof str !== 'string') {
        return str;
    }

    let urlRegex = /(https?:\/\/\S+)/g;
    return str.trim()
        .replace(/\n/g, " ") // Replace newlines with spaces
        .replace(/\s+/g, " ") // Replace multiple spaces with a single space
        .replace(/\\/g, "") // Remove backslashes
        .replace(/<\s*(https?:\/\/[^>\s]+)\s*>/g, "$1") // normalize existing <> wrappers
        .replace(urlRegex, (_, url) => normaliseWmeHostname(url)) // ensure WME URLs are normalised
        .replace(urlRegex, (_, url) => `<${encodeURI(url)}>`); // wrap every remaining encoded URL once
}

// Normalise hostname in WME URLs to Production only
function normaliseWmeHostname(url) {
    try {
        const parsedUrl = new URL(url);
        LOG.debug(`Normalising WME hostname for URL: ${url}`);
        if (!Object.values(WME_HOSTS).includes(parsedUrl.hostname)) {
            return url; // Return the original URL if it's not a Waze URL
        }

        parsedUrl.hostname = WME_HOSTS.prod;
        LOG.debug(`Normalised WME hostname: ${parsedUrl.toString()}`);
        return parsedUrl.toString();
    } catch (error) {
        LOG.error(`Error normalising WME hostname: ${error.message}`);
        return url; // Return the original URL if there's an error
    }
}

/**
 * Makes an HTTP request using GM_xmlhttpRequest and returns a Promise that resolves with the parsed JSON response.
 * @param {string} type HTTP Method (e.g., 'GET', 'POST')
 * @param {string} url
 * @return {Promise<string>}
 */
function makeHTTPRequest(type, url) {
    return new Promise((resolve, reject) => {
        GM_xmlhttpRequest({
            method: type,
            url: url,
            headers: {"Referer": document.location.href},
            onload: function(response) {
                resolve(JSON.parse(response.response));
            },
            onerror: function(error) {
                reject(error);
            }
        });
    });
}

/**
 * Escapes special HTML characters for safe attribute/text interpolation.
 * @param {string} str
 * @returns {string}
 */
function escapeHtmlAttr(str) {
    return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

/**
 * Inserts text into a <textarea> or <input> at its current cursor/selection and triggers the input event.
 * @param {HTMLTextAreaElement|HTMLInputElement|null} inputEl
 * @param {string} text
 */
function insertTextAtCursor(inputEl, text) {
    if (!inputEl) return;
    const start = inputEl.selectionStart ?? inputEl.value.length;
    const end = inputEl.selectionEnd ?? inputEl.value.length;
    inputEl.setRangeText(text, start, end, "end");
    inputEl.focus();
    $(inputEl).trigger("input");
}

/**
 * Returns the custom server emoji map for a given country code.
 * @param {string|undefined} countryCode
 * @returns {Object<string, {code: string, icon: string}>}
 */
function getServerEmojiMap(countryCode) {
    if (!countryCode || typeof COUNTRY_EMOJI_DB === "undefined" || !COUNTRY_EMOJI_DB[countryCode]) return {};
    return COUNTRY_EMOJI_DB[countryCode];
}

/**
 * Renders Discord markdown to HTML using discordMarkdown while resolving `:emoji_key:` server emojis to inline `<img>` tags.
 * @param {string} source
 * @param {string|undefined} countryCode
 * @param {Object} [options]
 * @returns {string}
 */
function renderDiscordMarkdown(source, countryCode, options = {}) {
    const serverEmojiMap = getServerEmojiMap(countryCode);
    const urlHtml = (node, output, state) => discordMarkdown.htmlTag("a", output(node.content, state), {
        href: discordMarkdown.markdownEngine.sanitizeUrl(node.target),
        rel: "noopener noreferrer",
        target: "_blank",
        tabindex: "-1",
    }, state);

    if (!customDiscordParser || !customDiscordHtmlOutput) {
        if (discordMarkdown?.rulesDefault && discordMarkdown?.rulesEmbed && discordMarkdown?.markdownEngine && discordMarkdown?.htmlTag) {
            const customRules = Object.assign({}, discordMarkdown.rulesDefault, discordMarkdown.rulesEmbed, {
                serverEmoji: {
                    order: discordMarkdown.rulesDefault.discordEmoji.order,
                    match: (src, state) => {
                        const match = /^:([A-Za-z0-9_~-]+):/.exec(src);
                        if (!match) return null;
                        const map = state.discordCallback?.serverEmojiMap;
                        return map && Object.hasOwn(map, match[1]) ? match : null;
                    },
                    parse: (capture, _parse, state) => ({
                        key: capture[1],
                        icon: state.discordCallback.serverEmojiMap[capture[1]].icon,
                    }),
                    html: (node, _output, state) => discordMarkdown.htmlTag("img", "", {
                        class: "d-emoji wmestd-d-emoji",
                        src: node.icon,
                        alt: `:${node.key}:`,
                        title: `:${node.key}:`,
                    }, false, state),
                },
                autolink: Object.assign({}, discordMarkdown.rulesDefault.autolink, {html: urlHtml}),
                url: Object.assign({}, discordMarkdown.rulesDefault.url, {html: urlHtml}),
                link: Object.assign({}, discordMarkdown.rulesEmbed.link, {html: urlHtml}),
            });
            customDiscordParser = discordMarkdown.markdownEngine.parserFor(customRules);
            customDiscordHtmlOutput = discordMarkdown.markdownEngine.outputFor(customRules, "html");
        }
        else {
            return discordMarkdown.toHTML(source, options);
        }
    }

    return discordMarkdown.toHTML(
        source,
        {
            ...options,
            discordCallback: {
                ...(options.discordCallback || {}),
                serverEmojiMap,
            },
        },
        customDiscordParser,
        customDiscordHtmlOutput
    );
}

/**
 * Replaces `:emoji_key:` tokens with their Discord `<:name:id>` codes from `COUNTRY_EMOJI_DB`,
 * leaving code blocks, inline code, and angle-bracketed URLs untouched.
 * @param {string} text
 * @param {string|undefined} countryCode
 * @returns {string}
 */
function replaceServerEmojisWithCodes(text, countryCode) {
    if (typeof text !== "string" || !text) return text;
    const emojiMap = getServerEmojiMap(countryCode);
    if (!Object.keys(emojiMap).length) return text;

    return text.replace(/(```[\s\S]*?```|`[^`]+`|<https?:\/\/[^>]+>)|:([A-Za-z0-9_~-]+):/g, (fullMatch, ignored, key) => {
        if (ignored) return fullMatch;
        return Object.hasOwn(emojiMap, key) && emojiMap[key]?.code ? emojiMap[key].code : fullMatch;
    });
}

//Auto Lock Change
function autoLockClick() {
    if (document.getElementById('lockRank-4') === null) {
        setTimeout(autoLockClick, 800);
        LOG.debug("Tab is still loading so we'll wait before auto-clicking the lock level");
    }
    else {
        let levelTo = String(wmeStdTo - 1); // FIXME: Should cast str to num first
        let wmeLockLvl = '#lockRank-' + levelTo;
        LOG.info(`Trigger click on ${wmeLockLvl}`);
        //        document.getElementById("edit-buttons").style.display = "flex";
        //        document.querySelector("#segment-edit-general > form > div.lock-edit").style.display = "flex"
        document.querySelector("#segment-edit-general > form > div.lock-edit")
        $(wmeLockLvl).click();
    }
}

// Get browser language and load translations
async function localisation () {
    /** Localization Spreadsheet SheetName: same as {@link I18n.locale Browser Locale}
     * @see {@link https://docs.google.com/spreadsheets/d/1kW09NbMJUYU0nNRYUmwsoushZo7I-oQShCfr8hnr_hs/edit?usp=sharing WMESTS Localizations Spreadsheet}
     * @see {@link https://docs.google.com/spreadsheets/d/1-yHvAwVMMPjcqQ7Js0BRusb_3kJbFmGreSIjCBkkcG8/edit?gid=0#gid=0 WMESTD Localizations Spreadsheet}
     */
    let sheetName = SHEETS_API.sheetName
    LOG.info(`Browser locale is: ${I18n.locale}`)

    /**
     * Brings the strings translations from Google Sheets v4 API
     * @param {string} i18n {@link I18n} locale as the browser locale
     * @async
     */
    async function requestTranslations (i18n) {
        const cons_connect_one = SHEETS_API.link + SHEETS_API.sheet + "/values/"
        const cons_connect_two = "!" + SHEETS_API.range + "?key=" + SHEETS_API.key
        let translations = [];
        let sheetsRequestStatus = false

        //Trying to make Beta vs. Prod. Compatibility - HTTP
        if (location.host === WME_HOSTS.beta) {
            await makeHTTPRequest('GET', cons_connect_one + sheetName + cons_connect_two)
                .then(function (response) {
                    LOG.debug(response);
                    $.each(response.values, function (key, val) {
                        if (!(Array.isArray(val) && val.length)) {
                            translations.push("Not Translated")
                        }
                        else {
                            translations.push(val)
                        }
                    });
                    sheetsRequestStatus = true;
                    LOG.debug("Localisation: Tampermonkey HTTP succeeded");
                })
                .catch(function (error) {
                    LOG.error(error);
                    LOG.error("Localisation: Tampermonkey HTTP failed!");
                });
        }
        else {
            await $.get(cons_connect_one + i18n + cons_connect_two)
                .then(function (response) {
                    LOG.debug(response);
                    $.each(response.values, function (key, val) {
                        if (!(Array.isArray(val) && val.length)) {
                            translations.push("Not Translated")
                        }
                        else {
                            translations.push(val)
                        }
                    });
                    sheetsRequestStatus = true;
                    LOG.debug("Localisation: $.get succeeded");
                })
                .catch(function (error) {
                    LOG.error(error);
                    LOG.error("Localisation: $.get failed!");
                });
        }

        sheetsRequestStatus ? LOG.debug('Successfully fetched localisation data using Google Sheets API') : WazeWrap.Alerts.error(SCRIPT_NAME, 'Cannot connect to Google Sheets API');

        // Merge fetched translations into master list
        translationsInfo = translationsInfo.concat(translations.flat(Infinity));
    }

    // Checking if required translations different from any English language
    if (!(["en-US", "en-GB", "en-AU", I18n.defaultLocale].includes(I18n.locale))) {
        // Checking if the language is available for display
        if (SUPPORTED_LANG.includes(I18n.locale)) {
            sheetName = I18n.locale
            try {
                LOG.info(`Loading translations for ${sheetName} locale`);
                await requestTranslations(sheetName); // Modify and ask for local storage before call the request
            } catch (e) {
                LOG.error(`Error while calling 'requestTranslations' function: ${e}`);
            }
        }
        else if (!(SUPPORTED_LANG.includes(I18n.locale))) {
            if (LS.get(KEYS_IDS.WMESTDLangAlert) === SCRIPT_VERSION) {
                LOG.debug('Alert already sent with this version');
            }
            else {
                WazeWrap.Alerts.warning(SCRIPT_NAME, `This language is not yet supported, loading default. \nDo you want a translation? ask your community, or send a request to wmestd@fire.fundersclub.com with a Gmail account to became localizer. \nMissing locale is: ${I18n.locale}`);
                LS.set(KEYS_IDS.WMESTDLangAlert, SCRIPT_VERSION);
            }

            try {
                LOG.info("Loading default locale due to missing translation for the browser locale");
                await requestTranslations(sheetName); // Modify and ask for local storage before call the request
            } catch (e) {
                LOG.error(`Error while calling 'requestTranslations' function: ${e}`);
            }
        }
    }
    else { // Loads default language because no translation is required
        try {
            LOG.info("Loading default locale; no translation required for the browser locale");
            await requestTranslations(sheetName); // Modify and ask for local storage before call the request
        } catch (e) {
            LOG.error(`Error while calling 'requestTranslations' function: ${e}`);
        }
    }

    LOG.info("Localisations loaded correctly");
}

/**
 * Lazily fetches and caches standard Unicode emoji groups (excluding bare skin-tone/hair modifiers).
 * @returns {Promise<{name: string, emojis: {emoji: string, name: string, slug: string}[]}[]>}
 */
async function getStandardEmojiGroups() {
    if (cachedEmojiGroups) return cachedEmojiGroups;
    LOG.debug("Fetching standard emojis from Unicode Emoji JSON...");
    try {
        const raw = await makeHTTPRequest("GET", UNICODE_EMOJI_URL);
        const groups = Array.isArray(raw)
            ? raw
            : Object.entries(raw).map(([name, emojis]) => ({name, emojis}));
        cachedEmojiGroups = groups.filter((group) => group.name !== "Component");
        LOG.info(`Loaded ${cachedEmojiGroups.length} standard emoji groups from Unicode Emoji JSON.`);
    } catch (e) {
        LOG.error(`Failed to load standard emojis: ${e}`);
        cachedEmojiGroups = [];
    }
    return cachedEmojiGroups;
}

// Injects custom CSS into the page for styling the closure icon
async function injectCss() {
    const css = [
        // Override some of the default WME styles
        '.w-icon.w-icon-closure:after { content: "";position: inherit;width: 3px;height: 100%;top: 0px;background: red;left: 50%;transform: translate(-10%, 0) rotate(45deg); }',
        // Custom styles for the script's UI elements [WIP]
        `#wmestd-preview a { --wme-studio-accent: var(--primary, #4f8cc2); text-decoration: none; color: var(--primary, #4f8cc2); }`,
        '.wmestd-ph-icon:focus-visible { outline: 2px solid var(--primary_variant, #4f8cc2); outline-offset: 2px; }',
        '.wmestd-subtitle { font-size: 0.9em; color: var(--disabled_text, #999); margin-top: 0.5em; }',
        `.wmestd-inline-flex-centered { display: inline-flex; align-items: center; gap: 0.25rem }`,
        '.wmestd-h3 { font-size: 1.25rem; }',
        `#wmestd-cancel-btn:focus-visible {
            box-shadow: 0 2px 0 var(--alarming_variant, #ff4e4e);
            background-color: var(--surface_variant_red, #ffb7b7);
        }`,
        `#wmestd-send-btn:focus-visible {
            box-shadow: 0 2px 0 var(--safe_variant, #4f8cc2);
            background-color: var(--surface_variant_green, #b7ffb7);
        }`,
        `#wmestd-send-btn.btn-lightning:focus-visible {
            box-shadow: 0 2px 0 var(--cautious_variant, #ff5500);
            background-color: var(--surface_variant_orange, #ff9a00);
        }`,
        `html[data-wme-studio="on"] #${KEYS_IDS.WMESTDSatImages} { margin-right: 4rem; }`,
        `.wmestd-d-bot-tag-text {
            font-size: 0.8rem;
            font-weight: 600;
            position: relative;
            vertical-align: middle;
        }`,
        `.wmestd-d-bot-tag {
            --background-brand-discord: var(--blurple-50);
            --blurple-50: hsl(var(--blurple-50-hsl) / 1);
            --blurple-50-hsl: 234.935 calc(var(--saturation-factor, 1) * 85.556%) 64.706%;
            --saturation-factor: 1;
            border-radius: 4px;
            height: .9375rem;
            margin-inline-start: .25rem;
            padding: 0 .275rem;
            position: relative;
            top: .1rem;
            background: var(--background-brand-discord);
            color: var(--always_white);
            align-items: center;
            display: inline-flex;
            flex-shrink: 0;
            font-size: .625rem;
            text-indent: 0;
            text-transform: uppercase;
            vertical-align: top;
        }`,
        '.wmestd-input-with-emoji { position: relative; display: flex; align-items: flex-start; gap: 6px; }',
        `.wmestd-emoji-btn {
            flex: 0 0 auto;
            height: 2.25rem;
            width: 2.25rem;
            border: 1px solid #ccc;
            border-radius: 6px;
            background: var(--background_variant, #fff);
            color: var(--content_p1, #333);
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 1.15rem;
        }`,
        '.wmestd-emoji-btn:hover, .wmestd-emoji-btn[aria-expanded="true"] { border-color: var(--primary, #4f8cc2); color: var(--primary, #4f8cc2); }',
        `.wmestd-emoji-popover {
            position: absolute;
            top: calc(2.25rem + 4px);
            right: 0;
            z-index: 1000;
            width: clamp(50%, 15vw, 80vw);
            padding: 8px;
            border-radius: 8px;
            border: 1px solid #bbb;
            background: var(--background_default, #fff);
            color: var(--content_p1, #000);
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
        }`,
        '.wmestd-emoji-tabs { display: flex; gap: 4px; overflow-x: auto; padding: 6px 0; border-bottom: 1px solid #ddd; }',
        `.wmestd-emoji-tab {
            border: none;
            background: transparent;
            border-radius: 4px;
            padding: 4px 6px;
            cursor: pointer;
            font-size: 1rem;
            opacity: 0.65;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex: 0 0 auto;
        }`,
        '.wmestd-emoji-tab:hover, .wmestd-emoji-tab[aria-selected="true"] { opacity: 1; background: var(--background_variant, #ddd); }',
        `.wmestd-emoji-grid {
            display: grid;
            grid-template-columns: repeat(8, 1fr);
            gap: 4px;
            max-height: 200px;
            overflow-y: auto;
            padding-top: 6px;
        }`,
        `.wmestd-emoji-item {
            border: none;
            background: transparent;
            border-radius: 4px;
            padding: 4px;
            width: 32px;
            height: 32px;
            cursor: pointer;
            font-size: 1.25rem;
            display: inline-flex;
            align-items: center;
            justify-content: center;
        }`,
        '.wmestd-emoji-item:hover { background: var(--background_variant, #ddd); }',
        '.wmestd-emoji-item img, .wmestd-emoji-tab img { width: 22px; height: 22px; object-fit: contain; }',
        '.wmestd-emoji-status { grid-column: 1 / -1; text-align: center; padding: 12px 4px; font-size: 0.85rem; color: var(--disabled_text, #888); }',
        '.wmestd-d-emoji { width: 1.375em; height: 1.375em; object-fit: contain; vertical-align: -0.3em; }',
    ].join(' ');
    $(`<link id="wmestd-fa-all" rel="stylesheet" href="https://wazetoolsau.com/assets/css/fa-all.min.css" integrity="sha384-qrALq7+6jBOZIQsNnT6xGkMDru64qD6uTlDra39xrt2SoXl4pO3FX6Roz/RpR/BS" crossorigin="anonymous">`).appendTo('head');
    $(`<style id="wmestd-styles">${css}</style>`).appendTo('head');
    LOG.info("Custom CSS injected");
}

// Setup action locales
async function setupActionLocales() {
    ACTION_LOCALES[ACTIONS.closure] = translationsInfo[31]; // Closure
    ACTION_LOCALES[ACTIONS.open] = translationsInfo[32]; // Open
    ACTION_LOCALES[ACTIONS.lock] = translationsInfo[33]; // Lock
    ACTION_LOCALES[ACTIONS.unlock] = translationsInfo[34]; // Unlock
    ACTION_LOCALES[ACTIONS.validation] = translationsInfo[35]; // Validation
    ACTION_LOCALES[ACTIONS.hazard] = translationsInfo[43]; // Permanent Hazard
    ACTION_LOCALES[ACTIONS.sat_images] = translationsInfo[76]; // New Satellite Imagery
    ACTION_LOCALES[ACTIONS.city_seeding] = translationsInfo[77]; // New City Seeding
    ACTION_LOCALES[ACTIONS.shields] = translationsInfo[101]; // New Shields
    ACTION_LOCALES[ACTIONS.mur_solved] = translationsInfo[102]; // Close UR as Solved
    ACTION_LOCALES[ACTIONS.mur_rejected] = translationsInfo[103]; // Close UR as Not Identified
    ACTION_LOCALES[ACTIONS.es_accept] = translationsInfo[104]; // Close ES as Accepted
    ACTION_LOCALES[ACTIONS.es_reject] = translationsInfo[105]; // Close ES as Rejected

    LOG.info("Action locales set up");
}

// Setup issue type and subtype locales
async function setupIssueTypeLocales(){
    ISSUE_TYPE_LOCALES[ISSUE_TYPES.map_update_request] = translationsInfo[106]; // Map Update Request
    ISSUE_TYPE_LOCALES[ISSUE_TYPES.edit_suggestion] = translationsInfo[107]; // Edit Suggestion
    ISSUE_TYPE_LOCALES[ISSUE_TYPES.map_problem] = translationsInfo[108]; // Map Problem

    ISSUE_SUBTYPE_LOCALES[ISSUE_TYPES.map_update_request][ISSUE_SUBTYPES[ISSUE_TYPES.map_update_request].blocked_road] = translationsInfo[109];
    ISSUE_SUBTYPE_LOCALES[ISSUE_TYPES.map_update_request][ISSUE_SUBTYPES[ISSUE_TYPES.map_update_request].incorrect_address] = translationsInfo[110];
    ISSUE_SUBTYPE_LOCALES[ISSUE_TYPES.map_update_request][ISSUE_SUBTYPES[ISSUE_TYPES.map_update_request].incorrect_general_error] = translationsInfo[111];
    ISSUE_SUBTYPE_LOCALES[ISSUE_TYPES.map_update_request][ISSUE_SUBTYPES[ISSUE_TYPES.map_update_request].incorrect_junction] = translationsInfo[112];
    ISSUE_SUBTYPE_LOCALES[ISSUE_TYPES.map_update_request][ISSUE_SUBTYPES[ISSUE_TYPES.map_update_request].incorrect_missing_roundabout] = translationsInfo[113];
    ISSUE_SUBTYPE_LOCALES[ISSUE_TYPES.map_update_request][ISSUE_SUBTYPES[ISSUE_TYPES.map_update_request].incorrect_route] = translationsInfo[114];
    ISSUE_SUBTYPE_LOCALES[ISSUE_TYPES.map_update_request][ISSUE_SUBTYPES[ISSUE_TYPES.map_update_request].incorrect_turn] = translationsInfo[115];
    ISSUE_SUBTYPE_LOCALES[ISSUE_TYPES.map_update_request][ISSUE_SUBTYPES[ISSUE_TYPES.map_update_request].missing_bridge_overpass] = translationsInfo[116];
    ISSUE_SUBTYPE_LOCALES[ISSUE_TYPES.map_update_request][ISSUE_SUBTYPES[ISSUE_TYPES.map_update_request].missing_exit] = translationsInfo[117];
    ISSUE_SUBTYPE_LOCALES[ISSUE_TYPES.map_update_request][ISSUE_SUBTYPES[ISSUE_TYPES.map_update_request].missing_road] = translationsInfo[118];
    ISSUE_SUBTYPE_LOCALES[ISSUE_TYPES.map_update_request][ISSUE_SUBTYPES[ISSUE_TYPES.map_update_request].turn_not_allowed] = translationsInfo[119];
    ISSUE_SUBTYPE_LOCALES[ISSUE_TYPES.map_update_request][ISSUE_SUBTYPES[ISSUE_TYPES.map_update_request].wrong_driving_directions] = translationsInfo[120];

    LOG.info("Issue type and subtype locales set up");
}

// Setup satellite imagery locales
async function setupSatImagesLocales() {
    SAT_IMAGES_REASONS_LOCALES[SAT_IMAGES_REASONS.reason_a] = translationsInfo[83]; // Out of date
    SAT_IMAGES_REASONS_LOCALES[SAT_IMAGES_REASONS.reason_b] = translationsInfo[84]; // Low quality/resolution
    SAT_IMAGES_REASONS_LOCALES[SAT_IMAGES_REASONS.reason_c] = translationsInfo[85]; // Significant development
    SAT_IMAGES_REASONS_LOCALES[SAT_IMAGES_REASONS.reason_d] = translationsInfo[86]; // Damaged/Cloudy

    SAT_IMAGES_FRESHNESS_LOCALES[SAT_IMAGES_FRESHNESS.t_1y] = translationsInfo[88];
    SAT_IMAGES_FRESHNESS_LOCALES[SAT_IMAGES_FRESHNESS.t_6m] = translationsInfo[89];
    SAT_IMAGES_FRESHNESS_LOCALES[SAT_IMAGES_FRESHNESS.t_1m] = translationsInfo[90];
    SAT_IMAGES_FRESHNESS_LOCALES[SAT_IMAGES_FRESHNESS.t_1w] = translationsInfo[91];

    LOG.info("Satellite imagery locales set up");
}

// Create Settings Tab
async function loadSettingsTab() {
    // Update the language in the Browser's database
    /*function updateLanguageSelect() {
        let $languageSelect = $(`#${KEYS_IDS.WMESTDLanguage}`);
        $(`#${KEYS_IDS.WMESTDLanguage} option`).each(function () {
            $(this).remove();
        });
        let $languageSelectOptions = document.createElement('option');
        $languageSelectOptions.text = "------";
        if (!LANG_DB[LS.get(KEYS_IDS.WMESTDState)]) {
            $languageSelectOptions.text = "Default";
        }
        $languageSelect.append($languageSelectOptions);
        if (LS.get(KEYS_IDS.WMESTDState) && !LANG_DB[LS.get(KEYS_IDS.WMESTDState)]) {
            LS.set(KEYS_IDS.WMESTDServer, `${LS.get(KEYS_IDS.WMESTDState)}_en`);
            neededParams.WMESTDServer = LS.get(KEYS_IDS.WMESTDServer);
            $languageSelectOptions.selected = true;
        }
        let languageSelected = LANG_DB[LS.get(KEYS_IDS.WMESTDState)];
        for (let key in languageSelected) {
            $languageSelectOptions = document.createElement('option');
            $languageSelectOptions.text = languageSelected[key];
            $languageSelectOptions.value = `${LS.get(KEYS_IDS.WMESTDState)}_${key}`;
            if (LS.get(KEYS_IDS.WMESTDServer) === `${LS.get(KEYS_IDS.WMESTDState)}_${key}`) {
                neededParams.WMESTDServer = LS.get(KEYS_IDS.WMESTDServer);
                $languageSelectOptions.selected = true;
            }
            $languageSelect.append($languageSelectOptions);
        }
    }*/

    // Update the state in the Browser's database
    function updateStateSelect() {
        let $stateSelect = $(`#${KEYS_IDS.WMESTDState}`);
        $(`#${KEYS_IDS.WMESTDState} option`).each(function () {
            $(this).remove();
        });

        let $stateSelectOptions = document.createElement('option');
        $stateSelectOptions.text = translationsInfo[18]; // No State
        if (STATE_DB[LS.get(KEYS_IDS.WMESTDCountry)]) {
            $stateSelectOptions.text = "------"
            $stateSelectOptions.selected = true;
        }
        $stateSelectOptions.id = `${LS.get(KEYS_IDS.WMESTDCountry)}_ns`; // By default, assume No State available in database
        $stateSelect.append($stateSelectOptions)

        let statesInSelectedCountry = STATE_DB[LS.get(KEYS_IDS.WMESTDCountry)];
        for (let stateKey in statesInSelectedCountry) {
            let stateCode = `${LS.get(KEYS_IDS.WMESTDCountry)}_${stateKey}`;
            $stateSelectOptions = document.createElement('option');
            $stateSelectOptions.text = statesInSelectedCountry[stateKey];
            $stateSelectOptions.id = stateCode;
            $stateSelectOptions.value = stateCode;
            if (LS.get(KEYS_IDS.WMESTDState) === stateCode) {
                $stateSelectOptions.selected = true;
                neededParams.WMESTDState = statesInSelectedCountry[stateKey];
            }
            $stateSelect.append($stateSelectOptions);
        }
        // updateLanguageSelect();
    }

    function updateServerSelect() {
        let $serverSelect = $(`#${KEYS_IDS.WMESTDServer}`);
        if ($serverSelect.length) {
            $serverSelect.find('option').each(function () {
                $(this).remove();
            });
        }
        $serverSelect.append(` ${!LS.get(KEYS_IDS.WMESTDServer) ? '<option>------</option>' : `<option id="${LS.get(KEYS_IDS.WMESTDServer)}" value="${LS.get(KEYS_IDS.WMESTDServer)}" selected aria-selected="true">${LS.get(KEYS_IDS.WMESTDServer)}</option>`} `);
    }

    function updateServerConfig() {
        // If previously selected state doesn't have a language, set the server to the default language for that state.
        if (!LANG_DB[LS.get(KEYS_IDS.WMESTDState)]) {
            LS.set(KEYS_IDS.WMESTDServer, `${LS.get(KEYS_IDS.WMESTDState)}_en`);
            neededParams.WMESTDServer = LS.get(KEYS_IDS.WMESTDServer);
        }
        LOG.debug(`Server config updated: ${neededParams.WMESTDCountry}, ${neededParams.WMESTDState}, ${neededParams.WMESTDServer}`);
    }

    function onCountryChanged() {
        const country_code = this.value;
        const country_name = this.options[this.selectedIndex].text;
        LOG.debug(`Country changed to ${country_code}: ${country_name}`);
        neededParams.WMESTDCountry = country_name;
        LS.set(KEYS_IDS.WMESTDCountry, country_code);
        LS.remove(KEYS_IDS.WMESTDState);
        LS.remove(KEYS_IDS.WMESTDServer);
        // LS.remove(KEYS_IDS.WMESTDLanguage); // Not in use
        // LS.remove(KEYS_IDS.WMESTDChannel); // FIXME: This is key is never used anywhere. Why was it even added?
        if (!STATE_DB[country_code]) { // If the country has no states, set the state to "No State"
            LS.set(KEYS_IDS.WMESTDState, `${country_code}_ns`);
            neededParams.WMESTDState = LS.get(KEYS_IDS.WMESTDState);
        }
        updateStateSelect();
    }

    function onStateChanged() {
        const state_code = this.value;
        const state_name = this.options[this.selectedIndex].text;
        LOG.debug(`State changed to ${state_code}: ${state_name}`);
        neededParams.WMESTDState = state_name;
        LS.set(KEYS_IDS.WMESTDState, state_code);
        // LS.remove(KEYS_IDS.WMESTDLanguage); // Not in use
        // LS.remove(KEYS_IDS.WMESTDChannel); // FIXME: This is key is never used anywhere. Why was it even added?
        // updateLanguageSelect();
        updateServerConfig();
        updateServerSelect();
    }

    /*function onLanguageChanged(event) {
        let selectEl = event.currentTarget;
        LOG.debug(`Language changed to ${selectEl.value}`);
        LS.set(KEYS_IDS.WMESTDServer, selectEl.value);
        neededParams.WMESTDServer = selectEl.value;
    }*/

    return wmeSdk.Sidebar.registerScriptTab().then(({tabLabel, tabPane}) => {
        /* eslint-disable indent */
        // noinspection CssUnresolvedCustomProperty
        const settingsHtml = `
<div id="${SCRIPT_ID}-settings" style="padding: 0 1rem;">
    <h6>
        <a href="https://wazetoolsau.com/wme-scripts/send-to-discord/" target="_blank" style="margin: calc(var(--space-always-xs, 8px) * -1) calc(var(--space-always-xxs, 4px) * -1)">
            <wz-button color="secondary" size="md" title="Visit ${SCRIPT_NAME} Homepage">${SCRIPT_NAME}</wz-button>
        </a>
    </h6>
    <span id="${KEYS_IDS.WMESTDVersion}-current">Current Version: <b>${SCRIPT_VERSION}</b></span><br>
    <span id="${KEYS_IDS.WMESTDVersion}-new"></span>

    <div style="margin-top: 1rem;">
        <label style="width: stretch">
        ${translationsInfo[19]} <!-- Country -->
        <select id="${KEYS_IDS.WMESTDCountry}" class="form-control" style="margin: 8px 0;">
            ${!LS.get(KEYS_IDS.WMESTDCountry) ? '<option>------</option>' : ''}
            ${Object.keys(COUNTRY_DB).map(key => { // Create select-options for Country list
                const selected = (LS.get(KEYS_IDS.WMESTDCountry) === key) ? 'selected' : '';
                if (selected) neededParams.WMESTDCountry = COUNTRY_DB[key];
                return `<option id="${key}" value="${key}" ${selected} >${COUNTRY_DB[key]}</option>`;
            }).join('')}
        </select>
        </label>
    </div>
    <div style="margin-top: 1rem;">
        <label style="width: stretch">
        ${translationsInfo[20]} <!-- State -->
        <select id="${KEYS_IDS.WMESTDState}" class="form-control" style="margin: 8px 0;">
            <option>------</option>
        </select>
        </label>
    </div>
    <div style="margin-top: 1rem;">
        <label style="display: flex; justify-content: flex-start; align-items: center; gap: 8px;" for="${KEYS_IDS.WMESTDDebug}">
            <input id="${KEYS_IDS.WMESTDDebug}" type="checkbox" ${DEBUG ? "checked" : ""} style="margin: 0;" />
            ${translationsInfo[45]}
        </label>
        <label style="display: flex; justify-content: flex-start; align-items: center; gap: 8px;" for="${KEYS_IDS.WMESTDAutoZoom}">
            <input id="${KEYS_IDS.WMESTDAutoZoom}" type="checkbox" ${autoZoom ? "checked" : ""} style="margin: 0;" />
            ${translationsInfo[92]}
        </label>
        <label style="display: flex; justify-content: flex-start; align-items: center; gap: 8px;" for="${KEYS_IDS.WMESTDAutoSelectServer}">
            <input id="${KEYS_IDS.WMESTDAutoSelectServer}" type="checkbox" ${autoSelectServer ? "checked" : ""} style="margin: 0;" />
            ${translationsInfo[121]}
        </label>
    </div>
    <div id="${KEYS_IDS.WMESTDChannel}" style="margin-top: 1rem; display: ${DEBUG ? 'block': 'none'};">
        <label style="width: stretch">
            ${translationsInfo[21]} <!-- Channel -->
            <select id="${KEYS_IDS.WMESTDServer}" class="form-control" style="margin: 8px 0;" aria-readonly="true" disabled>
                ${!LS.get(KEYS_IDS.WMESTDServer) ? '<option>------</option>' : `<option id="${LS.get(KEYS_IDS.WMESTDServer)}" value="${LS.get(KEYS_IDS.WMESTDServer)}" selected aria-selected="true">${LS.get(KEYS_IDS.WMESTDServer)}</option>`}
            </select>
        </label>
    </div>
</div>
`;
        /* eslint-enable indent */

        // Add all elements to the tab
        tabLabel.innerHTML = TRUSTED_TYPE_POLICY.createHTML(I_SETTINGS);
        tabLabel.dataset.scriptName = SCRIPT_NAME;
        tabLabel.dataset.scriptVersion = SCRIPT_VERSION;
        tabLabel.dataset.iconUrl = ICON_SRC.discord.src;
        tabLabel.dataset.userscriptUrl = SCRIPT_URL;
        tabPane.innerHTML = TRUSTED_TYPE_POLICY.createHTML(settingsHtml);

        // If previously selected country doesn't have states, set the state to "No State".
        if (!STATE_DB[LS.get(KEYS_IDS.WMESTDCountry)]) {
            LS.set(KEYS_IDS.WMESTDState, `${LS.get(KEYS_IDS.WMESTDCountry)}_ns`);
            neededParams.WMESTDState = LS.get(KEYS_IDS.WMESTDState);
        }

        updateStateSelect();
        updateServerConfig();

        // Wire up listeners
        document.getElementById(KEYS_IDS.WMESTDCountry).addEventListener('change', onCountryChanged, false);
        document.getElementById(KEYS_IDS.WMESTDState).addEventListener('change', onStateChanged, false);
        document.getElementById(KEYS_IDS.WMESTDDebug).addEventListener('change', (event) => {
            DEBUG = event.target.checked;
            LS.set(KEYS_IDS.WMESTDDebug, DEBUG);
            $(`#${KEYS_IDS.WMESTDChannel}`).css('display', DEBUG ? 'block' : 'none');
            LOG.warn(`DEBUG mode is now ${DEBUG ? 'enabled' : 'disabled'}`);
        }, false);
        document.getElementById(KEYS_IDS.WMESTDAutoZoom).addEventListener('change', (event) => {
            autoZoom = event.target.checked;
            LS.set(KEYS_IDS.WMESTDAutoZoom, autoZoom);
            LOG.warn(`Auto Zoom is now ${autoZoom ? 'enabled' : 'disabled'}`);
        }, false);
        document.getElementById(KEYS_IDS.WMESTDAutoSelectServer).addEventListener('change', (event) => {
            autoSelectServer = event.target.checked;
            LS.set(KEYS_IDS.WMESTDAutoSelectServer, autoSelectServer);
            LOG.warn(`Auto Select Server is now ${autoSelectServer ? 'enabled' : 'disabled'}`);
        }, false);
        // document.getElementById(KEYS_IDS.WMESTDLanguage).addEventListener('change', onLanguageChanged, false);

        LOG.info("Settings tab loaded in Sidebar");
    });
}

// Set up a monitor to check for script updates using WazeWrap.Alerts.ScriptUpdateMonitor
async function setupScriptUpdateMonitor() {
    if (!WazeWrap.Alerts) {
        setTimeout(setupScriptUpdateMonitor, 1000);
        LOG.debug("WazeWrap.Alerts not ready, waiting");
        return;
    }

    try {
        const updateMonitor = new WazeWrap.Alerts.ScriptUpdateMonitor(SCRIPT_NAME, SCRIPT_VERSION, SCRIPT_DOWNLOAD_URL, GM_xmlhttpRequest, SCRIPT_UPDATE_URL);
        updateMonitor.start();
        LOG.info("Script update monitor set up");
    } catch (error) {
        LOG.error(`Error setting up script update monitor: ${error}`);
    }

    try {
        await _updateSettingsTabIfNewReleaseAvailable();
        LOG.info("Settings tab updated if new release available");
    } catch (error) {
        LOG.error(`Error updating settings tab: ${error}`);
    }

    // Since WazeWrap does not provide callbacks to utilise the new version value, if available,
    // we are going to borrow their code to check once and update the version in settings.
    async function _fetchLatestReleaseVersion() {
        const metaUrl = SCRIPT_UPDATE_URL;
        const metaRegExp = /@version\s+(.+)/i;
        return new Promise((resolve, reject) => {
            GM_xmlhttpRequest({
                nocache: true, revalidate: true, url: metaUrl, onload(res) {
                    if (res.status === 503) {
                        resolve(503);
                    }
                    else if (res.status === 200) {
                        const versionMatch = res.responseText.match(metaRegExp);
                        if (versionMatch?.length !== 2) {
                            throw new Error(`Invalid RegExp expression (${metaRegExp}) or version # could not be found at this URL: ${metaUrl}`);
                        }
                        resolve(res.responseText.match(metaRegExp)[1]);
                    }
                    else {
                        resolve(res);
                    }
                }, onerror(res) {
                    reject(res);
                },
            });
        });
    }

    async function _updateSettingsTabIfNewReleaseAvailable() {
        const sleep = (delay) => new Promise((resolve) => setTimeout(resolve, delay));
        let latestVersion;
        try {
            let tries = 1;
            const maxTries = 3;
            while (tries <= maxTries) {
                latestVersion = await _fetchLatestReleaseVersion();
                if (latestVersion === 503) {
                    if (tries < maxTries) {
                        LOG.debug(`${SCRIPT_NAME}: Checking for latest version again (retry #${tries})`);
                        await sleep(1000);
                    }
                    else {
                        LOG.error(`${SCRIPT_NAME}: Failed to check latest version #. Too many 503 status codes returned.`);
                    }
                    tries += 1;
                }
                else if (latestVersion.status) {
                    LOG.error(`${SCRIPT_NAME}: Error while checking for latest version. ${JSON.stringify(latestVersion)}`);
                    return;
                }
                else {
                    break;
                }
            }
        } catch (ex) {
            LOG.error(`${SCRIPT_NAME}: Error while checking for latest version. ${JSON.stringify(ex)}`);
            return;
        }
        if (latestVersion > SCRIPT_VERSION) {
            $(`#${KEYS_IDS.WMESTDVersion}-new`).css('color', 'var(--safe_variant, green)').html(`New version available: <b><a href="${SCRIPT_DOWNLOAD_URL}" target="_blank">${latestVersion}</a></b>`).show();
        }
    }
}

// Show update notes if the script has been updated
async function showUpdateNotes() {
    ///////////////////////////////////////
    //         Check if updated          //
    ///////////////////////////////////////
    let installedVersion = LS.get(KEYS_IDS.WMESTDVersion) || localStorage.getItem(KEYS_IDS.WMESTDVersion);
    if (installedVersion) {
        if (installedVersion === SCRIPT_VERSION) {
            LOG.info("Script is up to date");
        }
        else {
            if (!WazeWrap.Interface) {
                setTimeout(showUpdateNotes, 1000);
                LOG.debug("WazeWrap not ready, waiting");
                return;
            }

            LS.set(KEYS_IDS.WMESTDVersion, SCRIPT_VERSION);
            LOG.info(`Script has been updated from ${installedVersion} to ${SCRIPT_VERSION}`);

            let updateNotes = []; // Update Notes
            Object.entries(_WHATS_NEW_LIST).forEach(([version, notes]) => {
                if (installedVersion === version) {
                    updateNotes.push("<span style='font-weight: bold'>What's New?</span>");
                    return;
                }
                if (updateNotes.length) { // Assumed first line has been added above.
                    updateNotes.push(`${version}:<br> ${notes}`);
                }
            });
            // Reverse sort the update notes from second element to last element, so the latest version is on top
            updateNotes = [updateNotes[0], ...updateNotes.slice(1).toReversed()];
            updateNotes.push("&nbsp;");
            LOG.debug(`Update Notes: ${updateNotes.join("; ")}`);

            WazeWrap.Interface.ShowScriptUpdate(SCRIPT_NAME, SCRIPT_VERSION, updateNotes.join("<br><br>"), "");
        }
    }
    else {
        LS.set(KEYS_IDS.WMESTDVersion, SCRIPT_VERSION);
    }
}

// Set up a location overlay to display the current location on the map for debugging only
async function setupLocationOverlay() {
    const container = document.querySelector(".overlay-container");
    if (!container) {
        LOG.warn("Location overlay: WME overlay container not found.");
        return;
    }

    if (document.getElementById("wmestd-location-overlay")) return;

    const overlay = document.createElement("div");
    overlay.id = "wmestd-location-overlay";
    Object.assign(overlay.style, {
        position: "absolute",
        top: "1rem",
        left: "50%",
        transform: "translate(-50%, 0)",
        zIndex: "10",
        padding: "6px 10px",
        borderRadius: "4px",
        background: "var(--background_default, #fff)",
        color: "var(--content_p1, #000)",
        pointerEvents: "none",
    });

    container.appendChild(overlay);

    let latestUpdate = 0;

    async function updateLocationOverlay() {
        const update = ++latestUpdate;
        try {
            const currentZoomLevel = await wmeSdk.Map.getZoomLevel();
            const {cityName, stateName, countryName} = await getLocationNames();
            if (update !== latestUpdate) return; // A newer map event has superseded this one
            const location = [cityName, stateName, countryName].join(" / ");
            const suffix = currentZoomLevel < 12 ? " (stale data)" : "";
            overlay.textContent = `${SCRIPT_SHORTNAME} Top Location: ${location || "Unavailable"}${suffix}`;
            overlay.hidden = !DEBUG;
        } catch (e) {
            LOG.error(`Location overlay: ${e}`);
        }
    }

    await updateLocationOverlay();
    wmeSdk.Events.on({eventName: "wme-map-move-end", eventHandler: updateLocationOverlay});
    wmeSdk.Events.on({eventName: "wme-map-data-loaded", eventHandler: updateLocationOverlay});
}

// Wait for the map data to finish loading before proceeding with any operations that depend on the map being fully loaded
async function waitForMapDataLoaded() {
    return new Promise((resolve, reject) => {
        let done = false;

        async function checkLoaded() {
            try {
                const isLoading = await wmeSdk.State.isMapLoading();
                if (done) return;
                if (isLoading) {
                    LOG.debug(`\tMap is loading... Wait for it to finish.`);
                    return;
                }
                done = true;
                handlerCleanup();
                LOG.debug(`\tMap has finished loading.`);
                resolve();
            } catch (e) {
                done = true;
                handlerCleanup();
                reject(e);
            }
        }

        // Subscribe before the first check, so the event cannot be missed while the check is pending
        const handlerCleanup = wmeSdk.Events.on({eventName: "wme-map-data-loaded", eventHandler: checkLoaded});
        checkLoaded();
    });
}

/**
 * Get the localised string for a given action, or return the action key if no localisation is found.
 * @param action
 * @param defaultValue
 * @return {String|*}
 */
function getActionL18n(action, defaultValue = null) {
    // Only use default value if it is not null; An empty string is a valid default value, so we don't want to override it with the action key
    defaultValue = (defaultValue === null) ? action : defaultValue;
    return ACTION_LOCALES[action] || defaultValue; // Fallback to the action key if no localisation is found
}

/**
 * Get the localised string for a given issue type, or return the issue type key if no localisation is found.
 * @param issueType
 * @param defaultValue
 * @return {*}
 */
function getIssueTypeL18n(issueType, defaultValue = "General Error") {
    return ISSUE_TYPE_LOCALES[issueType] || defaultValue; // Fallback to the issue type key if no localisation is found
}

/**
 * Get the localised string for a given venue category, or return the category ID if no localisation is found.
 * @param {import('wme-sdk-typings').VenueCategoryId} categoryId
 * @param {string|null} defaultValue
 * @return {Promise<string>} Localised name of the venue category, or the category ID if no localisation is found
 */
async function getVenueCategoryL18n(categoryId, defaultValue = null) {
    if (!wmeVenueCategories) {
        const categories = await wmeSdk.DataModel.Venues.getAllVenueCategories();
        wmeVenueCategories = new Map(categories.map(category => [category.id, category.localizedName]));
    }
    // Only use default value if it is not null; An empty string is a valid default value, so we don't want to override it with the categoryId
    defaultValue = (defaultValue === null) ? categoryId : defaultValue;
    return wmeVenueCategories.get(categoryId) || defaultValue; // Fallback to the categoryId if no localisation is found
}

/**
 * Formats a past timestamp as a relative time, e.g. "3 days ago".
 * @param {number} timestamp Epoch time in milliseconds (values below 1e12 are treated as seconds).
 * @return {string} Empty string if the timestamp is invalid.
 */
function formatTimeAgo(timestamp) {
    if (!Number.isFinite(timestamp)) return "";
    const ms = timestamp < 1e12 ? timestamp * 1000 : timestamp;
    const seconds = Math.max(0, Math.round((Date.now() - ms) / 1000));
    const units = [["year", 31536000], ["month", 2592000], ["day", 86400], ["hour", 3600], ["minute", 60]];
    const [unit, size] = units.find(([, unitSeconds]) => seconds >= unitSeconds) ?? ["second", 1];
    return new Intl.RelativeTimeFormat(I18n.locale, {numeric: "auto"}).format(-Math.floor(seconds / size), unit);
}

/**
 * Get the localised string for a given issue subtype, or return the issue subtype key if no localisation is found.
 * @param issueType
 * @param issueSubtype
 * @param defaultValue
 * @return {String|*}
 */
function getIssueSubtypeL18n(issueType, issueSubtype, defaultValue = "General Error") {
    return ISSUE_SUBTYPE_LOCALES[issueType]?.[issueSubtype] || defaultValue; // Fall back to the default value if no localisation is found
}

/**
 * Get the localised string for a given satellite imagery reason, or return the reason key if no localisation is found.
 * @param reason
 * @param defaultValue
 * @return {String|*}
 */
function getSatImagesReasonL18n(reason, defaultValue = null) {
    // Only use default value if it is not null; An empty string is a valid default value, so we don't want to override it with the reason key
    defaultValue = (defaultValue === null) ? reason : defaultValue;
    return SAT_IMAGES_REASONS_LOCALES[reason] || defaultValue; // Fallback to the reason key if no localisation is found
}

/**
 * Get the localised string for a given satellite imagery freshness, or return the freshness key if no localisation is found.
 * @param freshness
 * @param defaultValue
 * @return {String|*}
 */
function getSatImagesFreshnessL18n(freshness, defaultValue = null) {
    // Only use default value if it is not null; An empty string is a valid default value, so we don't want to override it with the freshness key
    defaultValue = (defaultValue === null) ? freshness : defaultValue;
    return SAT_IMAGES_FRESHNESS_LOCALES[freshness] || defaultValue; // Fallback to the freshness key if no localisation is found
}

/**
 * Get the icon for a given action, or a default question mark icon if the action is not recognised.
 * @param action
 * @param preposition
 * @return {*|jQuery|JQuery<HTMLElement>|HTMLElement}
 */
function getActionIcon(action, preposition = "for") {
    const $icon = $(ACTION_ICONS[action] || `<button id="${KEYS_IDS.WMESTDIconPrefix}-${action}" class="${action}" style="border:none; background-color: transparent;" title="Ask ${preposition} ${action}"><i class="fa fas fa-question-circle" style="color:#000000; font-size: ${ICON_HEIGHT};"></i></button>`); // Fallback to a question mark icon if no icon is found
    $icon.prop('title', `Ask ${preposition} ${getActionL18n(action)}`); // Update the title with the localised action name
    return $icon;
}

/**
 * Returns the segment corresponding to the given segment ID, or null if not found.
 * @param {number} segmentId
 * @return {Promise<import('wme-sdk-typings').Segment|null>}
 */
async function getSegment(segmentId) {
    try {
        LOG.debug(`Retrieving segment with ID ${segmentId}`);
        const segment = await wmeSdk.DataModel.Segments.getById({segmentId: segmentId});
        if (segment) {
            LOG.debug(`Segment ${segmentId} found in DataModel`);
            return segment;
        }
        // Ensure the segment is loaded in the DataModel
        const loadedSegment = await wmeSdk.DataModel.Segments.findSegment({segmentId: segmentId});
        LOG.debug(`Segment ${segmentId} loaded from external sources: ${loadedSegment ? 'found' : 'not found'}`);
        return loadedSegment;
    } catch (e) {
        LOG.error(`Error retrieving segment with ID ${segmentId}: ${e}`);
        return null;
    }
}

/**
 * Returns an array of segments corresponding to the given segment IDs.
 * @param {number[]} segmentIds
 * @return {Promise<import('wme-sdk-typings').Segment[]>}
 */
async function getSegments(segmentIds) {
    const segments = [];
    for (const segmentId of segmentIds) {
        const segment = await getSegment(segmentId);
        if (segment) {
            segments.push(segment);
        }
    }
    return segments;
}

/**
 * Returns an array of all alternate streets for the given segments.
 * @param {import('wme-sdk-typings').Segment[]} segments
 * @return {Promise<import('wme-sdk-typings').Street[]>}
 */
async function getAllAlternateStreets(segments) {
    const streetIds = segments.flatMap(segment => segment.alternateStreetIds ?? []);
    const streets = await Promise.all(streetIds.map(async streetId => wmeSdk.DataModel.Streets.getById({ streetId })));
    return streets.filter(Boolean);
}

/**
 * Returns the most common street name among the given segments, or null if no common name is found.
 * @param {import('wme-sdk-typings').Segment[]} segments
 * @return {Promise<null|string>}
 */
async function getCommonStreetName(segments) {
    if (!segments || segments.length === 0) {
        return null;
    }

    // Old Code
    const nameCounts = new Map();
    for (const seg of segments) {
        const streetIds = [seg.primaryStreetId, ...(seg.alternateStreetIds ?? [])].filter(x => x !== null);
        const streets = await Promise.all(streetIds.map(async streetId => wmeSdk.DataModel.Streets.getById({ streetId })));
        const streetNames = new Set(streets.map(street => street?.name).filter(Boolean));
        for (const streetName of streetNames) nameCounts.set(streetName, (nameCounts.get(streetName) ?? 0) + 1);
    }

    const [mostCommonName, count] = [...nameCounts.entries()].sort((a, b) => b[1] - a[1])[0] ?? [];
    return `${count === segments.length ? mostCommonName : `${mostCommonName} and others`}`.trim();
}

/**
 * Finds the closest on-screen drivable segment to the given point, ignoring PLR and PR segments if the options are set
 * @function findClosestSegment
 * @param {import('wme-sdk-typings').Point|import('wme-sdk-typings').Polygon} featureGeometry The given point or polygon to which find the closest segment.
 * @param {boolean} ignorePLR If true, "Parking Lot Road" segments will be ignored when finding the closest segment.
 * @param {boolean} ignoreUnnamedPR If true, "Private Road" segments will be ignored when finding the closest segment.
 * @returns {Promise<import('wme-sdk-typings').Segment | undefined>} The closest segment to the given point, or undefined if no segments are found.
 **/
async function findClosestSegment(featureGeometry, ignorePLR, ignoreUnnamedPR) {
    /**
     * Returns an array of all segments in the current extent
     * @function getOnscreenSegments
     * @returns {Promise<import('wme-sdk-typings').Segment[]>} An array of all segments in the current extent
     **/
    async function getOnscreenSegments() {
        let wmeAllSegments = await wmeSdk.DataModel.Segments.getAll();
        let wmeMapExtent = await wmeSdk.Map.getMapExtent();
        let onScreenSegments = [];

        LOG.debug(`All Segments: ${wmeAllSegments.length}`);
        for (const seg of wmeAllSegments) {
            if (turf.intersect(turf.featureCollection([turf.bboxPolygon(turf.bbox(turf.lineString(seg.geometry.coordinates))), turf.bboxPolygon(wmeMapExtent)]))) {
                onScreenSegments.push(seg);
            }
        }
        LOG.debug(`On-Screen Segments: ${onScreenSegments.length}`);

        return onScreenSegments;
    }

    /**
     * Returns the street name for a given primary street ID
     * @param primaryStreetID
     * @return {Promise<string | undefined>}
     */
    async function getStreetName(primaryStreetID) {
        return (await wmeSdk.DataModel.Streets.getById({streetId: primaryStreetID}))?.name;
    }

    let onscreenSegments = await getOnscreenSegments();
    let minDistance = Infinity;
    let closestSegment;

    for (const osSegment of onscreenSegments) {

        let segmentType = osSegment.roadType;
        const ignoredTypes = [WME_ROAD_TYPES.PEDESTRIAN_BOARDWALK, WME_ROAD_TYPES.STAIRWAY, WME_ROAD_TYPES.RAILROAD, WME_ROAD_TYPES.RUNWAY_TAXIWAY];
        if (ignoredTypes.includes(segmentType)) {
            continue;
        }

        if (ignorePLR && segmentType === WME_ROAD_TYPES.PARKING_LOT_ROAD) {
            continue;
        }

        if (ignoreUnnamedPR && segmentType === WME_ROAD_TYPES.PRIVATE_ROAD && !!(await getStreetName(osSegment.primaryStreetId))) {
            continue;
        }

        try {
            let segmentLine = turf.lineString(osSegment.geometry.coordinates);

            let featurePointPolygon;
            if (featureGeometry.type === 'Point') {
                featurePointPolygon = turf.point(featureGeometry.coordinates);
            }
            else if (featureGeometry.type === 'Polygon') {
                featurePointPolygon = turf.center(turf.points(featureGeometry.coordinates[0]));
            }

            let distanceToSegment = turf.pointToLineDistance(featurePointPolygon, segmentLine, {units: 'meters'});
            if (distanceToSegment < minDistance) {
                minDistance = distanceToSegment;
                closestSegment = osSegment;
            }
            LOG.debug(`Distance to segment ${closestSegment.id}: ${distanceToSegment} meters`);
        } catch (e) {
            LOG.error(`Error calculating distance to segment ${osSegment.id}: ${e}`);
            break; // Exit the loop if there's an error to avoid further unnecessary calculations
        }
    }
    LOG.debug(`Closest segment found: ${closestSegment ? closestSegment.id : 'None'}`);
    return closestSegment;
}

/**
 * Returns the required rank for a given permanent hazard type based on the country-specific lock levels.
 * @param hazardType
 * @return {*|number} The required rank for the given permanent hazard type, or 2 (L2) if not found in the database.
 */
function getRequiredRankForPH(hazardType) {
    const phType = hazardType.replace(/^ph_/, '');
    return COUNTRY_LOCKS_DB[LS.get(KEYS_IDS.WMESTDCountry)]?.ph_lvl[phType] ?? 2; // Default to L2 if not found
}

/**
 * Returns the required rank for seeding cities based on the country-specific lock levels.
 * @return {*|number}
 */
function getRequiredRankForSeedingCities() {
    return COUNTRY_LOCKS_DB[LS.get(KEYS_IDS.WMESTDCountry)]?.cities ?? 4; // Default to L4 if not found
}

/**
 * Returns the required rank for shields based on the country-specific lock levels.
 * @return {*|number}
 */
function getRequiredRankForShields() {
    return COUNTRY_LOCKS_DB[LS.get(KEYS_IDS.WMESTDCountry)]?.shields ?? 4; // Default to L4 if not found
}

/**
 * Returns the required rank for satellite imagery requests based on the country-specific lock levels.
 * @return {*|number}
 */
function getRequiredRankForSatImages() {
    return COUNTRY_LOCKS_DB[LS.get(KEYS_IDS.WMESTDCountry)]?.sat_images ?? 5; // Default to L5 if not found
}

/**
 * Whether an individual Suggestion within an EditSuggestion is still unresolved.
 * @param {import('wme-sdk-typings').Suggestion} suggestion
 * @returns {boolean}
 */
function isSuggestionOpen(suggestion) {
    if (!suggestion.resolutionData?.length) {
        LOG.debug(`Suggestion ${suggestion.id} has no resolution data; assuming it is open`);
        return true;
    }
    const latest = suggestion.resolutionData.reduce((a, b) => (b.createdOn >= a.createdOn ? b : a));
    LOG.debug(`Suggestion ${suggestion.id} latest resolution: ${latest.resolution}; isOpen: ${latest.resolution === ES_STATUS.open}`);
    return latest.resolution === ES_STATUS.open;
}

/**
 * Resolves 0-based lock rank(s) for a single SuggestionEntityEdit from the WME DataModel.
 * @param {import('wme-sdk-typings').SuggestionEntityEdit} edit
 * @returns {number[]}
 */
async function getEntityEditLockRanks({objectType, objectId}) {
    LOG.debug(`Getting entity edit lock ranks for ${objectType} (${objectId})`);
    if (!objectId) return [];

    const computedRanks = new Set();

    const segRank = (seg) => Math.max(seg?.lockRank ?? 0, seg?.rank ?? 0);

    try {
        switch (objectType) {
            case "segment": {
                const seg = await getSegment(Number(objectId));
                seg ? computedRanks.add(segRank(seg)) : LOG.debug(`Segment ${objectId} not found`);
                break;
            }
            case "street": {
                LOG.debug('Streets do not have a lock rank, hence we cannot determine a lock rank for this object type. Returning an empty array.');
                break;
            }
            case "houseNumber": {
                LOG.debug(`HouseNumbers do not have a lock rank, retrieving lock rank for associated segment.`);
                // For HouseNumbers, objectId is of the form `<segment_id>/<house_number>`
                const segmentId = Number(String(objectId).split('/')[0]);
                const seg = await getSegment(segmentId);
                seg ? computedRanks.add(segRank(seg)) : LOG.debug(`Segment ${segmentId} not found for HouseNumber ${objectId}`);
                break;
            }
            case "node": {
                const node = await wmeSdk.DataModel.Nodes.getById({nodeId: Number(objectId)});
                node ? (await getSegments(node.connectedSegmentIds)).forEach(seg => computedRanks.add(segRank(seg))) : LOG.debug(`Node ${objectId} not found`);
                break;
            }
            case "nodeConnection":
            case "pathConnection":
            case "junctionConnection": {
                // It seems like the objectId contains a superfluous '/' in the middle, so we need to remove it
                const turnId = String(objectId).replace('/', '');
                let turn = await wmeSdk.DataModel.Turns.getById({turnId}); // Data may not exist in the DataModel, and calling refresh doesn't seem to work.
                if (turn) {
                    (await getSegments([turn.fromSegmentId, turn.toSegmentId, ...(turn.segmentPath ?? [])])).forEach(seg => computedRanks.add(segRank(seg)));
                }
                else {
                    LOG.debug(`Turn ${turnId} not found in DataModel, attempting to manually get the fromSegmentId and toSegmentId from the objectId...`);
                    // We may want to manually get the fromSegmentId and toSegmentId from the objectId (separated by a `/`).
                    // Segment IDs are numeric, with a single character suffix ('r' or 'f') to indicate the direction of the segment. This suffix must also be removed.
                    // This may still fail if the individual segment IDs are not valid, but we can at least try to get the lock ranks for the segments if they are valid.
                    (await getSegments(objectId.split('/').map(id => Number(id.slice(0, -1))))).forEach(seg => computedRanks.add(segRank(seg)));
                }
                break;
            }
            case "junction": {
                const junction = await wmeSdk.DataModel.Junctions.getById({junctionId: Number(objectId)});
                junction ? (await getSegments(junction.segmentIds)).forEach(seg => computedRanks.add(segRank(seg))) : LOG.debug(`Junction ${objectId} not found`);
                break;
            }
            case "bigJunction": {
                const jb = await wmeSdk.DataModel.BigJunctions.getById({bigJunctionId: Number(objectId)});
                jb ? (await getSegments(jb.segmentIds)).forEach(seg => computedRanks.add(segRank(seg))) : LOG.debug(`BigJunction ${objectId} not found`);
                break;
            }
            case "venue": {
                const venue = await wmeSdk.DataModel.Venues.getById({venueId: String(objectId)});
                venue ? computedRanks.add(venue.lockRank ?? 0) : LOG.debug(`Venue ${objectId} not found`);
                break;
            }
            case "permanentHazard": {
                // Hazard can be any subclass of BasePermanentHazard. Interface defines a `lockRank`, some may also have `rank`.
                const hazard = await wmeSdk.DataModel.PermanentHazards.getById({hazardId: Number(objectId)});
                hazard ? computedRanks.add(hazard.lockRank ?? ACTION_MIN_RANK[ACTIONS.hazard]) : LOG.debug(`PermanentHazard ${objectId} not found`);
                hazard?.segmentId ? computedRanks.add(segRank(await getSegment(hazard.segmentId))) : LOG.debug(`PermanentHazard ${objectId} not found or has no segmentId`);
                break;
            }
            case "roadClosure": {
                const rc = await wmeSdk.DataModel.RoadClosures.getById({roadClosureId: String(objectId)});
                const seg = rc ? await getSegment(rc.segmentId) : null;
                computedRanks.add(Math.max(ACTION_MIN_RANK[ACTIONS.closure], seg ? segRank(seg) : 0))
                break;
            }
            case "turnClosure": {
                const tc = await wmeSdk.DataModel.TurnClosures.getById({turnClosureId: String(objectId)});
                const segRanks = tc ? (await getSegments([tc.fromSegmentId, tc.toSegmentId])).map(segRank) : [];
                computedRanks.add(Math.max(ACTION_MIN_RANK[ACTIONS.closure], ...segRanks));
                break;
            }
            case "mapComment": {
                const mc = await wmeSdk.DataModel.MapComments.getById({mapCommentId: String(objectId)});
                computedRanks.add(mc ? mc.lockRank ?? 0 : 0);
                break;
            }
            case "majorTrafficEvent": {
                const mte = await wmeSdk.DataModel.MajorTrafficEvents.getById({majorTrafficEventId: String(objectId)});
                computedRanks.add(mte ? mte.lockRank ?? 0 : 0);
                break;
            }
            default:
                LOG.debug(`Unhandled EditSuggestion objectType: ${objectType} (${objectId})`);
                break;
        }
    } catch (e) {
        LOG.error(`Error getting lock ranks for objectType: ${objectType}, objectId: ${objectId}; ${e}`);
    }
    LOG.debug(`Computed lock ranks for ${objectType} (${objectId}): ${JSON.stringify([...computedRanks])}`);
    return [...computedRanks];
}

/**
 * Returns all 0-based lock ranks of objects affected by unresolved suggestions in an EditSuggestion.
 * This includes the rank of the editor who submitted the suggestion.
 * @param {import('wme-sdk-typings').EditSuggestion} es
 * @returns {Promise<number[]>}
 */
async function getEditSuggestionLockRanks(es) {
    LOG.debug(`Getting lock ranks for EditSuggestion ${es.id}; ${es.suggestions?.length ?? 0} suggestions`);

    if (ES_LOCK_RANKS_CACHE.has(es.id)) {
        const ranks = ES_LOCK_RANKS_CACHE.get(es.id);
        LOG.debug(`\tCache hit for EditSuggestion ${es.id}: ${ranks}`);
        return ranks;
    }

    if (!es?.suggestions?.length) return [];

    const lockRanks = new Set();

    if (es.source === "WME" && es.modificationData?.createdBy) {
        const editorRank = (await wmeSdk.DataModel.Users.getByUserName({userName: es.modificationData.createdBy}))?.rank ?? 0
        lockRanks.add(editorRank);
        LOG.debug(`\tEditSuggestion ${es.id} is from WME by ${es.modificationData?.createdBy} (${editorRank});`);
    }
    /** @type import('wme-sdk-typings').SuggestionEntityEdit[] */
    const edits = es.suggestions
        .filter(isSuggestionOpen)
        .flatMap((suggestion) => suggestion.edits ?? []);
    LOG.debug(`\tEditSuggestion ${es.id} has ${edits.length} unresolved edits; ${JSON.stringify(edits)}`);

    const ranksByEdit = await Promise.all(edits.map(getEntityEditLockRanks));
    for (const rank of ranksByEdit.flat()) {
        lockRanks.add(rank);
    }

    const ranks = [...lockRanks].filter(Number.isFinite);
    if (ranks.length !== lockRanks.size) {
        LOG.warn(`Invalid lock ranks for EditSuggestion ${es.id}: ${JSON.stringify([...lockRanks])}`);
    }

    ES_LOCK_RANKS_CACHE.set(es.id, ranks);
    LOG.debug(`\tLock ranks for EditSuggestion ${es.id}: ${JSON.stringify(ranks)}`);

    return ranks;
}

/**
 * Returns an array of cities that are currently in view on the map.
 * @return {Promise<*[]>}
 */
async function getCitiesInView() {
    const mapExtent = await wmeSdk.Map.getMapExtent();
    const bbox = turf.bboxPolygon(mapExtent);
    const wmeCities = await wmeSdk.DataModel.Cities.getAll();
    const citiesInView = [];

    LOG.debug(`Total cities in WME: ${wmeCities.length}`);

    for (const city of wmeCities) {
        if (turf.booleanPointInPolygon(city.geometry.coordinates, bbox)) {
            LOG.debug(`City in view: ${city.name}`);
            citiesInView.push(city);
        }
    }

    return citiesInView.length ? citiesInView : wmeCities; // Fallback to all cities if none are in view
}

/**
 * Returns the current WME permalink (map position, zoom, env and current selection, including issues) as generated by the SDK.
 * @param {string|null} [iconAction] ACTIONS enum value to determine which params to include in the permalink.
 * @param {number|null} [requestedLock] Lock level to auto-apply on load (`wmestdto` param); only used for Lock/Unlock requests.
 * @returns {Promise<string>}
 */
async function buildPermalink({iconAction = null, requestedLock = null} = {}) {
    const permalink = normaliseWmeHostname(await wmeSdk.Map.getPermalink());
    try {
        const parsedUrl = new URL(permalink);
        const searchParams = new URLSearchParams(parsedUrl.searchParams);

        // Extract parts from which we will rebuild the permalink, keeping required parts and removing ones that may conflict.
        searchParams.delete("wmestdto"); // Remove any existing lock level from the permalink, as we will add it back if requested.
        searchParams.set("env", searchParams.get("env") || "row"); // Ensure env is set to row if not present.

        if (requestedLock !== null) {
            searchParams.set("wmestdto", String(requestedLock));
        }

        // mapUpdateRequest and editSuggestions are mutually exclusive; if both are present, we will keep only the one that is relevant to the action being requested.
        switch (iconAction) {
            case ACTIONS.mur_solved:
            case ACTIONS.mur_rejected:
                searchParams.delete("editSuggestions");
                break;
            case ACTIONS.es_accept:
            case ACTIONS.es_reject:
                searchParams.delete("mapUpdateRequest");
                break;
            default: // Remove both if the action is not related to either, as they conflict with each other, and also affect the ability to load the permalink correctly for segments/venues.
                searchParams.delete("mapUpdateRequest");
                searchParams.delete("editSuggestions");
                break;
        }

        return `${parsedUrl.origin}/editor?${searchParams.toString()}`;
        // return requestedLock === null ? permalink : `${permalink}${permalink.includes("?") ? "&" : "?"}wmestdto=${requestedLock}`;
    } catch (e) {
        LOG.error(`Error parsing permalink: ${e}`);
        return permalink; // Return the original URL if it cannot be parsed
    }
}

/**
 * Recommended Lock. Gets the previously defined by the community lock level for the segment `roadType`.
 * @param {import('wme-sdk-typings').Segment} segment One of selected segment(s) from WME SDK.
 * @returns {number} `ShouldBeLockedAt` as stated in the `RoadType` segment.
 */
function getShouldBeLockedAt(segment) {
    const shouldBeLockedAtDefault = 1; // Default L1
    const countryLocks = COUNTRY_LOCKS_DB[LS.get(KEYS_IDS.WMESTDCountry)];
    const countryLockLevel = {
        [WME_ROAD_TYPES.STREET]: countryLocks.str_lvl,
        [WME_ROAD_TYPES.PRIMARY_STREET]: countryLocks.pri_lvl,
        [WME_ROAD_TYPES.FREEWAY]: countryLocks.fwy_lvl,
        [WME_ROAD_TYPES.RAMP]: countryLocks.rmp_lvl,
        [WME_ROAD_TYPES.MAJOR_HIGHWAY]: countryLocks.maj_lvl,
        [WME_ROAD_TYPES.MINOR_HIGHWAY]: countryLocks.min_lvl,
    }
    let shouldBeLockedAt = segment.lockRank + 1; // 0-based index
    let roadType = segment.roadType;

    try {
        return Math.max(shouldBeLockedAt, countryLockLevel[roadType]); // If the recommended lock level is higher than the current lock level
    } catch (e) {
        LOG.error(`Error getting ShouldBeLockedAt for RoadType ${roadType}: ${e}`);
        return shouldBeLockedAtDefault; // Return default lock level if error occurs
    }
}

/**
 * Suggested lock level (1-indexed) for the given segments. Only used for Lock requests.
 * @param {import('wme-sdk-typings').Segment[]} segments
 * @returns {number}
 */
function getSuggestedLockLevel(segments) {
    return Math.max(1, ...segments.map(getShouldBeLockedAt));
}

/**
 * Required editor rank (1-indexed, L1-L6) who could act on this request.
 * @param {import('wme-sdk-typings').UserRank[]} lockRanks 0-based lock ranks of the selected features.
 * @param {string} iconAction ACTIONS enum value.
 * @returns {number} 1-indexed rank (L1-L6) of the lowest rank editor who could act on this request.
 */
function getRequiredRank(lockRanks, iconAction) {
    return Math.max(Math.max(...lockRanks, 0), ACTION_MIN_RANK[iconAction] ?? 0) + 1; // Normalised index to 1-indexed for display purposes (L1-L6)
}

/**
 * City, state and country names for the given address, falling back to the ones at the map centre.
 * @param {{city?: {name?: string}, state?: {name?: string}, country?: {name?: string}} | null} [address]
 * @returns {Promise<{cityName: string, stateName: string, countryName: string}>}
 */
async function getLocationNames(address) {
    return {
        cityName: address?.city?.name ?? (await wmeSdk.DataModel.Cities.getTopCity())?.name ?? "",
        stateName: address?.state?.name ?? (await wmeSdk.DataModel.States.getTopState())?.name ?? "",
        countryName: address?.country?.name ?? (await wmeSdk.DataModel.Countries.getTopCountry())?.name ?? "",
    };
}

/**
 * Human-readable description of the selection, e.g. "a segment: Main St" or "3 segments: Main St".
 * @param {{count: number, typeL10n: string, name: string}} selection
 * @returns {string}
 */
function buildSelectionText({count, typeL10n, name}) {
    return `${count > 1 ? `${count} ${typeL10n}${translationsInfo[29]}` : `${translationsInfo[30]} ${typeL10n}`}${name ? `: ${name}` : ""}`; // s or a
}

/**
 * Describes what a request is about: the open Issue Tracker item for issue actions, or the selected map features otherwise.
 * Called from {@link constructRequest()}.
 * @param {string} iconAction ACTIONS enum value.
 * @returns {{kind: "issue"|"feature", text: string, address: (object|null), lockRanks: import('wme-sdk-typings').UserRank[], segments: import('wme-sdk-typings').Segment[], hasUnsavedChanges: boolean} | null} `null` if there is nothing supported to act on.
 */
async function getSelectionContext(iconAction) {
    const issueType = ISSUE_ACTION_TYPES[iconAction];
    if (issueType) {
        // Issue actions don't need (and may not have) a feature selection.
        if (activeIssue?.type !== issueType) {
            LOG.warn(`No open ${issueType} for action ${iconAction}`);
            return null;
        }
        return {
            kind: "issue",
            text: `${getIssueTypeL18n(issueType)}${activeIssue.summary ? `: ${activeIssue.summary}` : ""}`,
            address: null,
            lockRanks: activeIssue.lockRanks ?? [],
            segments: [],
            hasUnsavedChanges: false,
        };
    }

    /*
     * Selected features from WME SDK
     *
     * Selection:
     *   | { ids: number[]; localizedTypeName: string; objectType: typeof SEGMENT }; 1+ segments
     *   | { ids: string[]; localizedTypeName: string; objectType: typeof VENUE }; 0|1 venue
     *   | { ids: string[]; localizedTypeName: string; objectType: typeof MAP_COMMENT }; 0|1 map comment
     *   | { ids: number[]; localizedTypeName: string; objectType: typeof SEGMENT_SUGGESTION }; 1+ segment suggestions
     */
    const selectedFeatures = await wmeSdk.Editing.getSelection();
    LOG.debug(selectedFeatures);

    // Only proceed if one or more supported features are selected.
    if (!selectedFeatures || !Object.values(FEATURES).includes(selectedFeatures.objectType) || !selectedFeatures.ids?.length) return null;

    const selectedIds = selectedFeatures.ids;
    let typeL10n;
    let name;
    let address;
    let hasUnsavedChanges = false;
    let segments = [];
    const lockRanks = [];

    switch (selectedFeatures.objectType) {
        case FEATURES.segment: {
            typeL10n = translationsInfo[28]; // segment
            segments = await getSegments(selectedIds);
            name = (await getCommonStreetName(segments)) || "";
            address = await wmeSdk.DataModel.Segments.getAddress({segmentId: selectedIds[selectedIds.length - 1]});
            for (const segment of segments) {
                lockRanks.push(segment.lockRank ?? segment.rank); // `lockRank` is user applied lock level, `rank` is the Waze's default lock level for the segment.
            }
            hasUnsavedChanges = selectedIds.some(segmentId => segmentId < 0);
            break;
        }
        case FEATURES.venue: {
            const venue = await wmeSdk.DataModel.Venues.getById({venueId: selectedIds[0]}); // Could return null if the venue is not found, but we assume it exists since it was selected.
            address = await wmeSdk.DataModel.Venues.getAddress({venueId: selectedIds[0]});
            typeL10n = `${await getVenueCategoryL18n(venue.categories[0])} ${translationsInfo[23]}`; // <venue category> venue
            name = venue.name || "";
            lockRanks.push(venue.lockRank);
            break;
        }
        case FEATURES.map_comment: {
            const mapComment = await wmeSdk.DataModel.MapComments.getById({mapCommentId: selectedIds[0]});
            const closestSegment = await findClosestSegment(mapComment.geometry, true, true);
            address = closestSegment ? await wmeSdk.DataModel.Segments.getAddress({segmentId: closestSegment.id}) : null; // Map Comment has only geometry (Point|Polygon).
            typeL10n = translationsInfo[26]; // map comment
            name = mapComment.subject || "";
            lockRanks.push(mapComment.lockRank);
            break;
        }
        default:
            LOG.warn(`Unsupported feature type: ${selectedFeatures.objectType}`);
            return null;
    }

    return {
        kind: "feature",
        text: buildSelectionText({count: selectedIds.length, typeL10n, name}),
        address,
        lockRanks,
        segments,
        hasUnsavedChanges,
    };
}

/**
 * Returns the server configuration for the currently selected server, or the server configuration for current location if auto-select is enabled and the zoom level is greater than 11.
 * This allows the user to have their default State channel selected, but if they zoom in to a specific area, the script will automatically select the server for that location.
 * @return {Promise<*|{metadata: {serverKey: *, serverName: *, countryName: *, stateName: *}}|{metadata: {serverKey: *|null|undefined, serverName: string, countryName: string, stateName: string}}>}
 */
async function getDestinationServer() {
    const currentSelectedServerConfig = {
        ...SERVER_DB[LS.get(KEYS_IDS.WMESTDServer)],
        metadata: {
            serverKey: LS.get(KEYS_IDS.WMESTDServer),
            serverName: [neededParams.WMESTDCountry, neededParams.WMESTDState].filter(Boolean).join('/'),
            countryCode: LS.get(KEYS_IDS.WMESTDCountry),
            countryName: neededParams.WMESTDCountry,
            stateName: neededParams.WMESTDState,
        },
    };
    let serverConfigForLocation, serverName, serverKey, countryCode, countryName, stateName;

    if (autoSelectServer && (await wmeSdk.Map.getZoomLevel()) > 11) {
        ({stateName, countryName} = await getLocationNames());
        // Reverse lookup country name from COUNTRY_DB and state name from STATE_DB to find their codes for comparison with the server config.
        countryCode = Object.keys(COUNTRY_DB).find(key => COUNTRY_DB[key] === countryName);
        const stateCode = countryCode ? Object.keys(STATE_DB[countryCode] || {}).find(key => STATE_DB[countryCode][key] === stateName) || "ns" : undefined; // Default to "ns" if no state is found for the country
        const langCode = "en"; // Default to English; We aren't using LANG_DB currently
        serverName = [countryName, stateName].filter(Boolean).join('/');
        serverKey = [countryCode, stateCode, langCode].filter(Boolean).join("_");
        serverConfigForLocation = SERVER_DB[serverKey];
    }

    return serverConfigForLocation ? {...serverConfigForLocation, metadata: {serverKey, serverName, countryCode, countryName, stateName}} : currentSelectedServerConfig;
}

// Creates the modal HTML for the request form
function getRequestModalHtml() {
    // noinspection CssUnresolvedCustomProperty
    return `
<div id="${KEYS_IDS.WMESTDRequestModal}" style="display:none; position:fixed; inset:0; z-index:99999;">
    <div class="wmestd-modal-backdrop" style="position:absolute; inset:0; background: var(--background_modal, #fff);"></div>
    <div class="wmestd-modal-panel" style="position:relative; width:min(760px, 92vw); max-height:90vh; overflow:auto; margin:5vh auto; border-radius:8px; box-shadow:0 8px 30px rgba(0,0,0,.35); padding:16px; background: var(--background_default, #eee);">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px;">
            <div style="flex:1; min-width:0;">
                <h3 id="wmestd-modal-title" style="margin:0 0 12px 0; text-overflow: ellipsis; overflow: clip; white-space: nowrap; font-size: 1.5rem">Request Details - ${SCRIPT_NAME}</h3>
                <wz-caption id="wmestd-modal-subtitle" class="subtitle" style="margin:0 0 12px 0; font-weight:normal;">
                    ${translationsInfo[63]} <span id="wmestd-modal-subtitle-channel" style="color: var(--hint-text, #aaa); font-weight: bold; border-bottom-style: dotted; border-bottom-width: thin"></span> Discord ${translationsInfo[21]}.
                </wz-caption>
            </div>
            <button id="wmestd-close-btn" type="button" title="Close" aria-label="Close" class="text-danger" style="flex:0 0 auto; border:none; background-color: transparent; cursor:pointer; padding:4px; display:flex; align-items:center;">
                <i class="fa fas fa-circle-xmark" style="font-size: 1.5rem;"></i>
            </button>
        </div>

        <div id="wme-reason-and-details-row" style="border:1px solid #ddd; border-radius:6px; padding:10px; margin-bottom:10px;">
            <div id="wmestd-reason-row" style="margin-bottom:10px;">
                <label for="wmestd-reason"><strong>${translationsInfo[1]} *</strong></label>
                <div class="wmestd-input-with-emoji">
                    <textarea id="wmestd-reason" rows="3" style="flex:1; width:100%; resize:vertical; height:unset; field-sizing:content; min-block-size:1lh; max-block-size:3lh;" placeholder="${translationsInfo[2]}"></textarea>
                    <button type="button" class="wmestd-emoji-btn" data-target="wmestd-reason" title="Insert emoji" aria-label="Insert emoji" aria-expanded="false" tabindex="-1">
                        <i class="fa far fa-face-smile"></i>
                    </button>
                    <div id="wmestd-emoji-popover" class="wmestd-emoji-popover" hidden>
                        <input id="wmestd-emoji-search" type="search" class="form-control" placeholder="Search emojis..." autocomplete="off" />
                        <div id="wmestd-emoji-tabs" class="wmestd-emoji-tabs" role="tablist"></div>
                        <div id="wmestd-emoji-grid" class="wmestd-emoji-grid"></div>
                    </div>
                </div>
            </div>

            <div id="wmestd-details-row" style="margin-bottom:10px;">
                <label for="wmestd-details"><strong>${translationsInfo[7]}</strong></label>
                <div class="wmestd-input-with-emoji">
                    <textarea id="wmestd-details" rows="3" style="flex:1; width:100%; resize:vertical; height:unset; field-sizing:content; min-block-size:1lh; max-block-size:3lh;" placeholder="${translationsInfo[61]}"></textarea>
                    <button type="button" class="wmestd-emoji-btn" data-target="wmestd-details" title="Insert emoji" aria-label="Insert emoji" aria-expanded="false" tabindex="-1">
                        <i class="fa far fa-face-smile"></i>
                    </button>
                </div>
            </div>
        </div>

        <div id="wmestd-lock-row" style="display:none; margin-bottom:10px; border:1px solid #ddd; border-radius:6px; padding:10px;">
            <label for="wmestd-lock-level"><strong>${translationsInfo[64]} *</strong></label>
            <wz-chip-select id="wmestd-lock-level" class="lock-level-selector">
                <div class="lock-level-ranks">
                    ${[1, 2, 3, 4, 5, 6].map((rank) => `<wz-checkable-chip id="wmestd-modal-lockRank-${rank}" value="${rank}" size="md">${rank}</wz-checkable-chip>`).join("")}
                </div>
            </wz-chip-select>
        </div>

        <div id="wmestd-closure-row" style="display:none; margin-bottom:10px; border:1px solid #ddd; border-radius:6px; padding:10px;">
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
                <div>
                    <label for="wmestd-closure-start"><strong>${translationsInfo[65]} *</strong></label><br />
                    <input id="wmestd-closure-start" type="datetime-local" style="height: 2rem;" />
                </div>
                <div>
                    <label for="wmestd-closure-end"><strong>${translationsInfo[66]} *</strong></label><br />
                    <input id="wmestd-closure-end" type="datetime-local" style="height: 2rem;" />
                </div>
                <div>
                    <label for="wmestd-closure-direction"><strong>${translationsInfo[58]} *</strong></label><br />
                    <select id="wmestd-closure-direction" style="height: 2rem;">
                        <option value="A<->B">A&lt;-&gt;B</option>
                        <option value="A->B">A-&gt;B</option>
                        <option value="B->A">B-&gt;A</option>
                    </select>
                </div>
            </div>
            <div style="margin-top:10px;">
                <label style="display:flex; align-items:center; gap:6px;" for="wmestd-mapnote-confirmed">
                    <input id="wmestd-mapnote-confirmed" type="checkbox" style="margin:0 4px 0 0;" />
                    ${translationsInfo[67]}
                </label>
            </div>
        </div>

        <div id="wmestd-permanent-hazard-row" style="display:none; margin-bottom:10px; border:1px solid #ddd; border-radius:6px; padding:10px;">
            <label for="wmestd-permanent-hazard-type" style="display: flex"><strong>${translationsInfo[68]} *</strong></label>
            <wz-caption class="subtitle" style="display: flex; width: stretch; font-weight:normal; color: var(--disabled_text, #999); margin-bottom:5px; margin-top: -5px">${translationsInfo[69]}</wz-caption>
            <div id="wmestd-permanent-hazard-icons" style="display:flex; flex-wrap:wrap; gap:8px;">
                ${Object.entries(ICON_SRC).filter(([key]) => key.startsWith("ph_")).map(([ph_key, ph_icon]) => `
                    <img class="wmestd-ph-icon" data-value="${ph_key}" src="${ph_icon.src}"
                    alt="${ph_icon.title} icon"
                    title="${ph_icon.title} (L${getRequiredRankForPH(ph_key)})"
                    role="button" tabindex="0"
                    style="width:${ICON_HEIGHT}; height:${ICON_HEIGHT}; cursor:pointer; border:1px solid #bbb; border-radius:6px; padding:4px;"
                    />
                `).join("")}
            </div>
            <input type="hidden" id="wmestd-permanent-hazard-type" value="" />
        </div>

        <div id="wmestd-city-seeding-row" style="display:none; margin-bottom:10px; border:1px solid #ddd; border-radius:6px; padding:10px;">
            <label for="wmestd-city-seeding-name" style="display: flex"><strong>${translationsInfo[80]} *</strong></label>
            <input type="text" id="wmestd-city-seeding-name" style="width:100%; resize:vertical;" placeholder="${translationsInfo[81]}" value="" />
        </div>

        <div id="wmestd-sat-images-row" style="display:none; margin-bottom:10px; border:1px solid #ddd; border-radius:6px; padding:10px;">
            <label for="wmestd-sat-images-reason" style="display: flex"><strong>${translationsInfo[82]} *</strong></label>
            <wz-caption class="subtitle" style="display: flex; width: stretch; font-weight:normal; color: var(--disabled_text, #999); margin-bottom:5px; margin-top: -5px">${translationsInfo[94]}</wz-caption>
            <wz-select id="wmestd-sat-images-reason" name="wmestd-sat-images-reason" placeholder="${translationsInfo[97]}">
                ${Object.entries(SAT_IMAGES_REASONS).map(([, reasonValue]) => `<wz-option value="${reasonValue}">${getSatImagesReasonL18n(reasonValue)}</wz-option>`).join("")}
            </wz-select>

            <label for="wmestd-sat-images-freshness" style="display: flex; margin-top:10px;"><strong>${translationsInfo[87]} *</strong></label>
            <wz-caption class="subtitle" style="display: flex; width: stretch; font-weight:normal; color: var(--disabled_text, #999); margin-bottom:5px; margin-top: -5px">${translationsInfo[95]}</wz-caption>
            <wz-chip-select id="wmestd-sat-images-freshness" name="wmestd-sat-images-freshness">
                ${Object.entries(SAT_IMAGES_FRESHNESS).map(([, freshnessValue], idx) => `<wz-checkable-chip ${idx === 0 ? 'checked=""' : ""} value="${freshnessValue}" size="lg">${getSatImagesFreshnessL18n(freshnessValue)}</wz-checkable-chip>`).join("")}
            </wz-chip-select>

            <label for="wmestd-sat-images-city" style="display: flex; margin-top:10px;"><strong>${translationsInfo[14]} *</strong></label>
            <input type="text" id="wmestd-sat-images-city" style="width:100%; resize:vertical; margin-top:10px;" placeholder="${translationsInfo[96]}" readonly disabled aria-readonly="true" aria-disabled="true" />
        </div>

        <div id="wme-preview-row" style="margin-bottom:10px; border:1px solid #ddd; border-radius:6px; padding:10px;">
            <label><strong>${translationsInfo[71]}</strong></label>
            <div id="wmestd-preview" style="width: stretch; min-height:160px; box-sizing:border-box; border-radius:4px; background:var(--background_variant, #eee); color:var(--content_default, #000); box-shadow: 3px 3px 2px 2px var(--shadow_default)"></div>
        </div>

        <div id="wmestd-errors-row" style="display: none; margin-bottom:10px; border:1px solid #f5c2c7; border-radius:6px; padding:10px; background:#fff5f6; color:#842029;">
            <strong>${translationsInfo[72]}:</strong>
            <ul id="wmestd-errors-list" style="margin:8px 0 0 18px; padding:0;"></ul>
        </div>

        <div id="wmestd-footer-row" style="display:flex; justify-content:flex-end; align-items: center; gap:8px;">
            <wz-caption class="subtitle" style="width: stretch; font-weight:normal; color: var(--disabled_text, #999)"> 
                ${SCRIPT_NAME} (${SCRIPT_VERSION}) 
                <span id="wmestd-modal-debug-label" style="display: ${DEBUG ? 'inline' : 'none'}; font-weight: bold; color: var(--cautious_variant, #ECCB49DA)">${translationsInfo[73]}</span>
            </wz-caption>
            <button id="wmestd-cancel-btn" type="button" class="btn btn-danger" style="color: var(--content_default, #fff) !important">${translationsInfo[74]}</button>
            <button id="wmestd-send-btn" type="button" class="btn ${DEBUG ? 'btn-default btn-lightning' : 'btn-primary btn-success'}" style="color: var(--content_default, #fff) !important">${translationsInfo[75]} ${translationsInfo[52]}</button>
        </div>
    </div>
</div>`;
}

/**
 * Collects request details from the user via a modal dialog and returns a Promise that resolves with the collected data.
 * TODO: This function is quite long and could be refactored into functions for better readability and maintainability.
 *  Return object should also be refactored into a class or interface for better type safety and clarity, such that
 *  we only return what is relevant to the request type (lock, closure, city-seeding, etc.) and not all possible fields.
 * @param {("Unlock"|"Lock"|"Validation"|"Closure"|"Open"|"City-Seeding")} iconAction ACTIONS enum value. Used to determine the required lock level for the request.
 * @param {Object} context Context object containing additional information for the request.
 * @param {string} context.permalink The permalink for the selected objects.
 * @param {string} context.textSelection The text representation of the selected objects.
 * @param {Object} context.locationDetails The location details for the request.
 * @param {string} context.locationDetails.city The city name for the request.
 * @param {string} context.locationDetails.state The state name for the request.
 * @param {string} context.locationDetails.country The country name for the request.
 * @param {string} context.locationDetails.formatted The formatted location string for the request.
 * @param {import('wme-sdk-typings').UserRank} context.suggestedLockLevel The suggested lock level for lock/unlock requests.
 * @param {import('wme-sdk-typings').UserRank} context.requiredRank The required rank for the request.
 * @param {string} context.iconActionLocale The localized string for the action type (e.g., "Lock", "Unlock").
 * @param {Function} context.basePreviewBuilder A function that builds the preview text for the request based on the collected data.
 * @returns {Promise<{cancelled: boolean, dismissed: (boolean|undefined), reason: string, details: string, isLockType: boolean, isClosureType: boolean, isCitySeedingType: boolean, lockLevel: number|null, closureStart: string|null, closureEnd: string|null, closureDirection: string|null, mapNoteConfirmed: boolean, requestedPHType: string|null, citySeedingName: string|null, satImagesFreshness: string|null, satImagesCity: string|null }>} A Promise that resolves with the collected request details.
 * @see {@link getRequestModalHtml} for the modal HTML structure.
 */
async function collectRequestViaModal(iconAction, context) {
    // context: { permalink, textSelection, locationDetails, suggestedLockLevel, requiredRank, iconActionLocale, basePreviewBuilder }
    // return: { cancelled, dismissed (only set when closed via the X button), reason, details, isLockType, isClosureType, isCitySeedingType, lockLevel, closureStart, closureEnd, closureDirection, mapNoteConfirmed, requestedPHType, citySeedingName }
    const destinationServer = await getDestinationServer();
    return new Promise((resolve) => {
        if (!document.getElementById(KEYS_IDS.WMESTDRequestModal)) {
            $("body").append(getRequestModalHtml());
        }

        const POST_INPUT_CHANGE_DEBOUNCE_MS = 350;
        let postInputChangeTimer = null;

        const $modal = $(`#${KEYS_IDS.WMESTDRequestModal}`);
        const $reason = $("#wmestd-reason");
        const $details = $("#wmestd-details");
        const $reasonRow = $("#wmestd-reason-row");
        const $lockRow = $("#wmestd-lock-row");
        const $lockLevel = $("#wmestd-lock-level");
        const $closureRow = $("#wmestd-closure-row");
        const $hazardRow = $("#wmestd-permanent-hazard-row");
        const $citySeedingRow = $("#wmestd-city-seeding-row");
        const $satImagesRow = $("#wmestd-sat-images-row");
        const $satImagesReason = $("#wmestd-sat-images-reason");
        const $satImagesFreshness = $("#wmestd-sat-images-freshness");
        const $satImagesCity = $("#wmestd-sat-images-city");
        const $start = $("#wmestd-closure-start");
        const $end = $("#wmestd-closure-end");
        const $direction = $("#wmestd-closure-direction");
        const $mapNote = $("#wmestd-mapnote-confirmed");
        const $hazardTypeInput = $("#wmestd-permanent-hazard-type");
        const $citySeedingName = $("#wmestd-city-seeding-name");
        const $preview = $("#wmestd-preview");
        const $errorRow = $("#wmestd-errors-row");
        const $errorList = $("#wmestd-errors-list");
        const $debugLabel = $("#wmestd-modal-debug-label");
        const $sendBtn = $("#wmestd-send-btn");
        const $emojiPopover = $("#wmestd-emoji-popover");
        const $emojiSearch = $("#wmestd-emoji-search");
        const $emojiTabs = $("#wmestd-emoji-tabs");
        const $emojiGrid = $("#wmestd-emoji-grid");
        const wzCheckableChipSelector = "wz-checkable-chip";
        const isLockType = [ACTIONS.lock, ACTIONS.unlock].includes(iconAction);
        const isClosureType = [ACTIONS.closure, ACTIONS.open].includes(iconAction);
        const isHazardType = [ACTIONS.hazard].includes(iconAction);
        const isCitySeedingType = [ACTIONS.city_seeding].includes(iconAction);
        const isSatelliteImageryType = [ACTIONS.sat_images].includes(iconAction);
        const channelNameOverride = {
            [ACTIONS.city_seeding]: destinationServer[SERVERS.discord][`channel_${CHANNELS.city_seeding}`],
            [ACTIONS.sat_images]: destinationServer[SERVERS.discord][`channel_${CHANNELS.sat_images}`]
        }[iconAction];
        const serverName = channelNameOverride ? [destinationServer.metadata.countryName, channelNameOverride].join('/') : destinationServer.metadata.serverName;
        const countryCode = destinationServer.metadata.countryCode;
        const serverEmojis = Object.entries(getServerEmojiMap(countryCode)).map(([key, val]) => ({
            insert: `:${key}:`,
            search: key.toLowerCase(),
            title: `:${key}:`,
            icon: val.icon,
        }));

        let emojiCategories = [];
        let renderedEmojiItems = [];
        let activeCategoryIdx = 0;
        let activeEmojiInputId = null;

        async function keydownEventHandler(event) {
            if (event.key === "Escape" && $modal.is(":visible")) {
                event.stopPropagation();
                event.preventDefault();
                LOG.debug(`Escape key pressed, closing modal or emoji popover. ${event.currentTarget}`);

                if ($emojiPopover.is(":visible")) {
                    LOG.debug(`Closing emoji popover.`);
                    const targetId = activeEmojiInputId;
                    closeEmojiPopover();
                    if (targetId) {
                        document.getElementById(targetId)?.focus();
                    }
                } else {
                    LOG.debug(`Closing modal.`);
                    document.removeEventListener("keydown", this);
                    clearModalErrors();
                    $modal.hide();
                    resolve({cancelled: true});
                }
            }
        }

        function closeEmojiPopover() {
            $emojiPopover.prop("hidden", true);
            $modal.find(".wmestd-emoji-btn").attr("aria-expanded", "false");
            activeEmojiInputId = null;
        }

        function renderEmojiItems(items, emptyMessage = "No matching emojis") {
            renderedEmojiItems = items;
            const html = items.length
                ? items.map((item, idx) => {
                    const safeTitle = escapeHtmlAttr(item.title);
                    return `<button type="button" class="wmestd-emoji-item" data-item-idx="${idx}" title="${safeTitle}">${item.icon ? `<img src="${escapeHtmlAttr(item.icon)}" alt="${safeTitle}" />` : item.insert}</button>`;
                }).join("")
                : `<div class="wmestd-emoji-status">${escapeHtmlAttr(emptyMessage)}</div>`;
            $emojiGrid[0].innerHTML = TRUSTED_TYPE_POLICY.createHTML(html);
        }

        function renderEmojiTabs() {
            const html = emojiCategories.map((cat, idx) => {
                const safeName = escapeHtmlAttr(cat.name);
                return `<button type="button" role="tab" class="wmestd-emoji-tab" data-idx="${idx}" title="${safeName}" aria-selected="${idx === activeCategoryIdx}">${cat.tabHtml}</button>`;
            }).join("");
            $emojiTabs[0].innerHTML = TRUSTED_TYPE_POLICY.createHTML(html);
        }

        async function openEmojiPopover($triggerBtn) {
            const targetId = $triggerBtn.attr("data-target");
            if (!targetId) return;

            activeEmojiInputId = targetId;
            $triggerBtn.closest(".wmestd-input-with-emoji").append($emojiPopover);
            $modal.find(".wmestd-emoji-btn").attr("aria-expanded", "false");
            $triggerBtn.attr("aria-expanded", "true");
            $emojiSearch.val("");
            $emojiTabs.show();
            $emojiPopover.prop("hidden", false);

            if (!cachedEmojiGroups) {
                $emojiTabs[0].innerHTML = TRUSTED_TYPE_POLICY.createHTML("");
                renderEmojiItems(serverEmojis, "Loading emojis...");
            }

            const standardGroups = await getStandardEmojiGroups();
            if ($emojiPopover.prop("hidden") || activeEmojiInputId !== targetId) return;

            emojiCategories = [
                ...(serverEmojis.length ? [{
                    name: `${destinationServer.metadata.countryName || countryCode} Discord Emojis`,
                    tabHtml: `<img src="${ICON_SRC.discord.src}" alt="Server" />`,
                    items: serverEmojis,
                }] : []),
                ...standardGroups.map((group) => ({
                    name: group.name,
                    tabHtml: EMOJI_GROUP_ICONS[group.name] || "🙂",
                    items: group.emojis.map((emojiObj) => ({
                        insert: emojiObj.emoji,
                        search: `${emojiObj.name} ${emojiObj.slug}`.toLowerCase(),
                        title: `${emojiObj.name} (:${emojiObj.slug}:)`,
                        icon: null,
                    })),
                })),
            ];
            activeCategoryIdx = 0;
            renderEmojiTabs();
            renderEmojiItems(emojiCategories[0]?.items ?? []);
        }

        let skipLockLevelValidation = false;

        const localeDateTimeFormatter = new Intl.DateTimeFormat(undefined, {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit"
        });

        function getLockLevelChips() {
            return $lockLevel.find(wzCheckableChipSelector);
        }

        function resetAllLockLevelChips() {
            getLockLevelChips().removeAttr("checked").removeAttr("selected").attr("aria-checked", "false");
        }

        function selectLockLevelChip($chip) {
            resetAllLockLevelChips();
            $chip.attr("checked", "").attr("selected", "").attr("aria-checked", "true");
        }

        /**
         * @return {import('wme-sdk-typings').UserRank}
         */
        function getSelectedLockLevelValue() {
            const $selectedChip = getLockLevelChips().filter(`${wzCheckableChipSelector}[checked], ${wzCheckableChipSelector}[selected], ${wzCheckableChipSelector}[aria-checked="true"]`).first();
            const value = Number.parseInt($selectedChip.attr("value") || "", 10);
            return Number.isInteger(value) ? value : 0;
        }

        function setSelectedLockLevel(level) {
            const parsedLevel = parseInt(level, 10);
            const normalizedLevel = String(Number.isNaN(parsedLevel) ? 1 : Math.max(1, Math.min(6, parsedLevel)));
            const $chips = getLockLevelChips();
            const $targetChip = $chips.filter(`[value="${normalizedLevel}"]`).first();
            if ($targetChip.length) {
                selectLockLevelChip($targetChip);
            }
        }

        function disableLockLevelChip(chip) {
            chip.attr("disabled", "true").attr("aria-disabled", "true");
        }

        function enableLockLevelChip(chip) {
            chip.removeAttr("disabled").removeAttr("aria-disabled");
        }

        function disableAllLockLevelChips() {
            getLockLevelChips().attr("disabled", "true").attr("aria-disabled", "true");
        }

        function enableAllLockLevelChips() {
            getLockLevelChips().removeAttr("disabled").removeAttr("aria-disabled");
        }

        function disableLockLevelChipsAbove(level) {
            const parsedLevel = parseInt(level, 10);
            const normalizedLevel = Number.isNaN(parsedLevel) ? 1 : Math.max(1, Math.min(6, parsedLevel));
            getLockLevelChips().each(function () {
                const chipValue = parseInt($(this).attr("value"), 10);
                chipValue > normalizedLevel ? disableLockLevelChip($(this)) : enableLockLevelChip($(this));
            });
        }

        function getSatImagesFreshnessChips() {
            return $satImagesFreshness.find(wzCheckableChipSelector);
        }

        function getSelectedSatImagesFreshnessValue() {
            const $selectedChip = getSatImagesFreshnessChips().filter(`${wzCheckableChipSelector}[checked], ${wzCheckableChipSelector}[selected], ${wzCheckableChipSelector}[aria-checked="true"]`).first();
            return getSatImagesFreshnessL18n($selectedChip.attr("value"), "");
        }

        function setSelectedSatImagesFreshness(value) {
            const $chips = getSatImagesFreshnessChips();
            const $targetChip = $chips.filter(`[value="${value}"]`).first();
            if ($targetChip.length) {
                selectSatImagesFreshnessChip($targetChip);
            }
        }

        function resetAllSatImagesFreshnessChips() {
            getSatImagesFreshnessChips().removeAttr("checked").removeAttr("selected").attr("aria-checked", "false");
        }

        function selectSatImagesFreshnessChip($chip) {
            resetAllSatImagesFreshnessChips();
            $chip.attr("checked", "").attr("selected", "").attr("aria-checked", "true");
        }

        function selectHazardTypeIcon($icon) {
            $(".wmestd-ph-icon").css("outline", "").removeAttr("aria-pressed");
            $icon.css("outline", "2px solid var(--cautious_variant, #4f8cc2)").attr("aria-pressed", "true");
            $hazardTypeInput.val($icon.data("value"));
        }

        function toLocalDateTimeInputValue(date) {
            const d = new Date(date);
            const pad = (value) => String(value).padStart(2, "0");
            return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
        }

        function parseLocalDateTime(value) {
            const parsed = new Date(String(value || ""));
            return Number.isNaN(parsed.getTime()) ? null : parsed;
        }

        function toLocaleDateTime(value) {
            const parsed = parseLocalDateTime(value);
            return parsed ? localeDateTimeFormatter.format(parsed) : "-";
        }

        function clearModalErrors() {
            $errorList.empty();
            $errorRow.hide();
        }

        function showModalErrors(messages) {
            const errors = (Array.isArray(messages) ? messages : [messages]).filter((message) => Boolean(message));
            if (!errors.length) {
                clearModalErrors();
                return;
            }
            $errorList.empty();
            errors.forEach((message) => {
                $errorList.append($("<li></li>").text(String(message)));
            });
            $errorRow.show();
        }

        function buildPreview() {
            const reasonText = sanitiseString($reason.val());
            const detailsText = sanitiseString($details.val());
            const lockLevel = getSelectedLockLevelValue();
            const startValue = String($start.val() || "");
            const endValue = String($end.val() || "");
            const startLocale = toLocaleDateTime(startValue);
            const endLocale = toLocaleDateTime(endValue);
            const lockText = isLockType ? `${translationsInfo[57]}: ${lockLevel || "-"}` : "";
            const closureText = isClosureType
                ? `${translationsInfo[54]}: ${startLocale}\n${translationsInfo[55]}: ${endLocale}\n${translationsInfo[58]}: ${$direction.val()}\n${translationsInfo[56]}: ${$mapNote.is(":checked") ? `${translationsInfo[59]}` : `${translationsInfo[60]}`}`
                : "";
            const hazardTypeText = isHazardType ? `${translationsInfo[68]}: ${$hazardTypeInput.val() ? ICON_SRC[$hazardTypeInput.val()].title : "-"}` : "";
            const citySeedingNameText = sanitiseString($citySeedingName.val());
            const satImagesReasonText = isSatelliteImageryType ? `${getSatImagesReasonL18n($satImagesReason.val(), "-")}` : "";
            const satImagesFreshnessText = isSatelliteImageryType ? `${getSelectedSatImagesFreshnessValue() || "-"}` : "";
            const satImagesCityText = isSatelliteImageryType ? `${$satImagesCity.val() || "-"}` : "";

            function applyDefaultPreviewStyles($element) {
                $element.css("white-space", "pre-wrap")
                    .css("overflow-wrap", "anywhere")
                    .css("font-family", "monospace")
                    .css("padding", "10px")
                    .css("border", "1px solid #bbb");
            }

            try {
                const preview = context.basePreviewBuilder({
                    reason: reasonText || satImagesReasonText,
                    details: detailsText,
                    lockLevel: lockLevel,
                    closureStart: startLocale,
                    closureEnd: endLocale,
                    closureDirection: $direction.val(),
                    mapNoteConfirmed: $mapNote.is(":checked"),
                    requestedPHType: $hazardTypeInput.val(),
                    citySeedingName: citySeedingNameText,
                    satImagesFreshness: satImagesFreshnessText,
                    satImagesCity: satImagesCityText
                });
                if (preview.html) {
                    $preview.html(preview.content);
                }
                else {
                    applyDefaultPreviewStyles($preview);
                    $preview.text(preview.content)
                }
            } catch (e) {
                // Fallback preview if caller does not provide builder
                LOG.error(`Error building preview: ${e}`);
                applyDefaultPreviewStyles($preview);
                $preview.text([
                    `Default Preview:\n`,
                    `${translationsInfo[13]}: ${context.iconActionLocale || iconAction}`,
                    `Selection: ${context.textSelection || "-"}`,
                    `Permalink: ${context.permalink || "-"}`,
                    `${translationsInfo[14]}: ${context.locationDetails.formatted || "-"}`,
                    `${translationsInfo[1]}: ${reasonText || satImagesReasonText || "-"}`,
                    `${translationsInfo[7]}: ${detailsText || "-"}`,
                    lockText,
                    closureText,
                    hazardTypeText,
                    `${isCitySeedingType ? `${translationsInfo[80]}: ${citySeedingNameText || "-"}` : ""}`,
                    `${isSatelliteImageryType ? `${translationsInfo[100]}: ${satImagesFreshnessText || "-"}` : ""}`,
                    `${isSatelliteImageryType ? `${translationsInfo[14]}: ${satImagesCityText || "-"}` : ""}`
                ].filter(Boolean).join("\n"));
            }
        }

        function scheduleBuildPreview() {
            if (postInputChangeTimer !== null) {
                clearTimeout(postInputChangeTimer);
            }

            postInputChangeTimer = setTimeout(() => {
                postInputChangeTimer = null;
                buildPreview();
            }, POST_INPUT_CHANGE_DEBOUNCE_MS);
        }


        // Set up modal title and subtitle, clear inputs, and set up initial state based on request type
        $("#wmestd-modal-title").text(`${context.iconActionLocale} ${translationsInfo[52]} - ${context.locationDetails.formatted || translationsInfo[53]}`);
        $("#wmestd-modal-subtitle-channel").text(serverName);
        $reason.val("");
        $details.val("");
        $debugLabel.css("display", DEBUG ? "inline" : "none");
        $sendBtn.toggleClass(["btn-default", "btn-lightning"], DEBUG);
        $sendBtn.toggleClass(["btn-primary", "btn-success"], !DEBUG);

        clearModalErrors();
        closeEmojiPopover();

        if (isLockType) {
            $lockRow.show();
            enableAllLockLevelChips();
            setSelectedLockLevel(context.suggestedLockLevel ?? 1);

            // If the request is to unlock, a user can only request unlock to their current rank or lower, so we should not allow them to select a higher lock level than their current lock level.
            if (iconAction === ACTIONS.unlock) {
                disableLockLevelChipsAbove(userRank);
                setSelectedLockLevel(userRank);
            }

        }
        else {
            $lockRow.hide();
            resetAllLockLevelChips();
            disableAllLockLevelChips();
        }

        if (isClosureType) {
            $closureRow.show();
            const start = new Date();
            const end = new Date(start.getTime() + (24 * 60 * 60 * 1000)); // Default to 24 hours later
            $start.val(toLocalDateTimeInputValue(start));
            $end.val(toLocalDateTimeInputValue(end));
            $direction.val("A<->B");
            $mapNote.prop("checked", false);

            if (iconAction === ACTIONS.open) {
                $closureRow.hide();
            }
        }
        else {
            $closureRow.hide();
            $start.val("");
            $end.val("");
            $direction.val("A<->B");
            $mapNote.prop("checked", false);
        }

        if (isHazardType) {
            $hazardRow.show();
            $hazardTypeInput.val("");
            $(".wmestd-ph-icon").css("outline", "").removeAttr("aria-pressed");
        }
        else {
            $hazardRow.hide();
            $hazardTypeInput.val("");
            $(".wmestd-ph-icon").css("outline", "").removeAttr("aria-pressed");
        }

        if (isCitySeedingType) {
            $citySeedingRow.show();
            $citySeedingName.val("");
        }
        else {
            $citySeedingRow.hide();
            $citySeedingName.val("");
        }

        if (isSatelliteImageryType) {
            $reasonRow.hide();
            $satImagesRow.show();
            $satImagesReason.val("");
            resetAllSatImagesFreshnessChips()
            setSelectedSatImagesFreshness(SAT_IMAGES_FRESHNESS.t_1y);

            LOG.debug(`Setting satellite imagery city input to: ${context.locationDetails.city}`);
            $satImagesCity.val(context.locationDetails.city || "");
            if (!context.locationDetails.city || context.locationDetails.city.trim() === "") {
                LOG.warn("No city name found in context for satellite imagery request. City input will be enabled.");
                getCitiesInView().then((cities) => {
                    if (cities.length > 0) {
                        const cityNames = cities.map(city => city.name).filter(name => name && name.trim() !== "");
                        if (cityNames.length > 0) {
                            $satImagesCity.val(cityNames.join(", "));
                        }
                        else {
                            LOG.warn("No valid city names found in the cities in view.");
                        }
                    }
                    else {
                        LOG.warn("No cities found in view for satellite imagery request.");
                    }
                }).catch((error) => LOG.error(`Error getting cities in view: ${error}`));
                $satImagesCity.removeAttr("disabled").removeAttr("aria-disabled").removeAttr("readonly").removeAttr("aria-readonly");
            }
            else {
                $satImagesCity.attr("disabled", "true").attr("aria-disabled", "true").attr("readonly", "true").attr("aria-readonly", "true");
            }
        }
        else {
            $reasonRow.show();
            $satImagesRow.hide();
            $satImagesReason.val("");
            resetAllSatImagesFreshnessChips();
            setSelectedSatImagesFreshness(SAT_IMAGES_FRESHNESS.t_1y);
            $satImagesCity.val("");
            $satImagesCity.attr("disabled", "true").attr("aria-disabled", "true").attr("readonly", "true").attr("aria-readonly", "true");
        }

        // Set up event handlers for modal inputs and buttons; TODO: Move validation logic to a separate function, possibly outside of the modal
        $modal.off("input change click keydown mousedown");
        $modal.on("input change", "input:not(#wmestd-emoji-search), textarea, select", () => {
            clearModalErrors();
            scheduleBuildPreview();
        });
        $modal.on("mousedown", ".wmestd-emoji-btn, .wmestd-emoji-item, .wmestd-emoji-tab", (e) => {
            e.preventDefault();
        });
        $modal.on("click", ".wmestd-emoji-btn", async (e) => {
            const $btn = $(e.currentTarget);
            const targetId = $btn.attr("data-target");
            if (!$emojiPopover.prop("hidden") && activeEmojiInputId === targetId) {
                closeEmojiPopover();
            }
            else {
                await openEmojiPopover($btn);
            }
        });
        $modal.on("click", ".wmestd-emoji-tab", (e) => {
            activeCategoryIdx = Number(e.currentTarget.dataset.idx);
            $emojiSearch.val("");
            renderEmojiTabs();
            renderEmojiItems(emojiCategories[activeCategoryIdx]?.items ?? []);
        });
        $modal.on("input", "#wmestd-emoji-search", (e) => {
            const query = e.currentTarget.value.trim().toLowerCase().replace(/^:|:$/g, "");
            if (!query) {
                $emojiTabs.show();
                renderEmojiItems(emojiCategories[activeCategoryIdx]?.items ?? []);
                return;
            }
            $emojiTabs.hide();
            const matches = emojiCategories.flatMap((cat) => cat.items).filter((item) => item.search.includes(query));
            renderEmojiItems(matches);
        });
        $modal.on("click", ".wmestd-emoji-item", (e) => {
            const item = renderedEmojiItems[Number(e.currentTarget.dataset.itemIdx)];
            const targetInput = activeEmojiInputId ? document.getElementById(activeEmojiInputId) : null;
            if (item && targetInput) {
                insertTextAtCursor(targetInput, ` ${item.insert}`);
            }
            // closeEmojiPopover(); // This was commented out to allow multiple emoji insertions without reopening the popover each time. It was annoying to be not able to insert multiple, for instance for LG icons.
        });
        $modal.on("mousedown", (e) => {
            if (!$emojiPopover.prop("hidden") && !$(e.target).closest("#wmestd-emoji-popover, .wmestd-emoji-btn").length) {
                closeEmojiPopover();
            }
        });
        $modal.on("click", "#wmestd-lock-level wz-checkable-chip", (event) => {
            selectLockLevelChip($(event.currentTarget));
            clearModalErrors();
            scheduleBuildPreview();
        });
        $modal.on("change", "#wmestd-sat-images-reason", () => {
            clearModalErrors();
            scheduleBuildPreview();
        });
        $modal.on("click", "#wmestd-sat-images-freshness wz-checkable-chip", (event) => {
            selectSatImagesFreshnessChip($(event.currentTarget));
            clearModalErrors();
            scheduleBuildPreview();
        });
        $modal.on("click keydown", ".wmestd-ph-icon", (e) => {
            if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
            if (e.type === "keydown") e.preventDefault();
            selectHazardTypeIcon($(e.currentTarget));
            clearModalErrors();
            scheduleBuildPreview();
        });
        $modal.on("click", "#wmestd-cancel-btn, .wmestd-modal-backdrop", () => {
            closeEmojiPopover();
            clearModalErrors();
            $modal.hide();
            resolve({cancelled: true});
        });
        $modal.on("click", "#wmestd-close-btn", () => {
            // Unlike Cancel, dismissing the modal doesn't warn that nothing was sent.
            closeEmojiPopover();
            clearModalErrors();
            $modal.hide();
            resolve({cancelled: true, dismissed: true});
        });
        $modal.on("click", "#wmestd-send-btn", () => {
            const reason = sanitiseString($reason.val()) || getSatImagesReasonL18n($satImagesReason.val(), "");
            const lockLevel = getSelectedLockLevelValue();
            const citySeedingName = sanitiseString($citySeedingName.val());
            const satImagesFreshness = getSelectedSatImagesFreshnessValue();
            const satImagesCity = sanitiseString($satImagesCity.val());
            const validationErrors = [];

            if (!reason) {
                validationErrors.push(`${translationsInfo[48]}.`);
            }

            if (isLockType && !skipLockLevelValidation && (userRank >= Math.max(context.requiredRank, lockLevel))) {
                validationErrors.push(`${translationsInfo[47]}.`);
                $modal.hide();
                WazeWrap.Alerts.confirm(SCRIPT_NAME,
                    `${translationsInfo[5]}\r\n${translationsInfo[46]}`,
                    () => { // Request already sent, send again
                        LOG.info("Editor level check triggered, user decided to continue anyway.");
                        skipLockLevelValidation = true;
                        $modal.show();
                    },
                    () => LOG.warn("User can edit this themselves, so no request is sent."),
                    `${translationsInfo[59]}`, `${translationsInfo[60]}`);
            }

            if (isClosureType) {
                if (!($start.val() && $end.val())) {
                    validationErrors.push(`${translationsInfo[49]}.`);
                }
                const startDate = parseLocalDateTime($start.val());
                const endDate = parseLocalDateTime($end.val());
                if (($start.val() || $end.val()) && !(startDate && endDate)) {
                    validationErrors.push(`${translationsInfo[50]}.`);
                }
                if (startDate && endDate && endDate <= startDate) {
                    validationErrors.push(`${translationsInfo[51]}.`);
                }
            }

            if (isHazardType && !skipLockLevelValidation) {
                if (!$hazardTypeInput.val()) {
                    validationErrors.push(`${translationsInfo[79]} ${translationsInfo[44].toLowerCase()}.`);
                }
                else if (userRank >= Math.max(context.requiredRank, getRequiredRankForPH($hazardTypeInput.val()))) {
                    validationErrors.push(`${translationsInfo[78]}.`);
                    $modal.hide();
                    WazeWrap.Alerts.confirm(SCRIPT_NAME,
                        `${translationsInfo[5]}\r\n${translationsInfo[46]}`,
                        () => { // Request already sent, send again
                            LOG.info("Editor level check triggered, user decided to continue anyway.");
                            skipLockLevelValidation = true;
                            $modal.show();
                        },
                        () => LOG.warn("User can edit this themselves, so no request is sent."),
                        `${translationsInfo[59]}`, `${translationsInfo[60]}`);
                }
            }

            if (isCitySeedingType && !citySeedingName) {
                validationErrors.push(`${translationsInfo[81]}.`);
                $citySeedingName.val(""); // Clear the input field to prompt the user to enter a value
            }

            if (isSatelliteImageryType) {
                if (!satImagesCity) {
                    validationErrors.push(`${translationsInfo[96]}.`);
                }
            }

            if (validationErrors.length) {
                showModalErrors(validationErrors);
                return;
            }

            closeEmojiPopover();
            clearModalErrors();
            $modal.hide();
            resolve({
                cancelled: false,
                reason,
                isLockType,
                isClosureType,
                details: sanitiseString($details.val()),
                lockLevel: isLockType ? lockLevel : null,
                closureStart: isClosureType ? toLocaleDateTime($start.val()) : null,
                closureEnd: isClosureType ? toLocaleDateTime($end.val()) : null,
                closureDirection: isClosureType ? $direction.val() : null,
                mapNoteConfirmed: isClosureType ? $mapNote.is(":checked") : null,
                requestedPHType: $hazardTypeInput.val() || null,
                citySeedingName: isCitySeedingType ? citySeedingName : null,
                satImagesFreshness: isSatelliteImageryType ? satImagesFreshness : null,
                satImagesCity: isSatelliteImageryType ? satImagesCity : null
            });
        });
        document.addEventListener("keydown", keydownEventHandler);

        // Build initial preview and show modal
        buildPreview();
        $modal.show();
        if ($reason.is(":visible")) {
            $reason.trigger("focus");
        }
        else if ($details.is(":visible")) {
            $details.trigger("focus");
        }
    });
}

/**
 * Constructs the request payload and sends it to the Discord webhook based on the provided action.
 * @param {string} iconAction - The action for which the request is being constructed (e.g., lock, unlock, closure, hazard, city_seeding, sat_images).
 * @return {Promise<void>}
 */
async function constructRequest(iconAction) {
    LOG.info(`Constructing request for action: ${iconAction}`);
    let channel;
    const currentSelectedServerConfig = await getDestinationServer();
    const iconActionLocale = getActionL18n(iconAction);
    const unsavedCount = await wmeSdk.Editing.getUnsavedChangesCount();

    const selectionContext = await getSelectionContext(iconAction);
    if (!selectionContext) {
        LOG.warn(`Nothing supported to send a request about for action: ${iconAction}`);
        WazeWrap.Alerts.warning(SCRIPT_NAME, translationsInfo[16]); // 'Nothing sent'
        return;
    }

    if (selectionContext.hasUnsavedChanges || unsavedCount > 0) {
        WazeWrap.Alerts.error(SCRIPT_NAME, translationsInfo[9]); // Unsaved_Objects
        return; // Exit early if there are unsaved changes
    }

    let permalink = await buildPermalink({iconAction});
    let requiredRank = getRequiredRank(selectionContext.lockRanks, iconAction);
    const textSelection = selectionContext.text;
    const shouldBeLockedAt = getSuggestedLockLevel(selectionContext.segments); // This is only used for Lock requests.

    const {cityName, stateName, countryName} = await getLocationNames(selectionContext.address);
    const locationDetails = {
        city: cityName,
        state: stateName,
        country: countryName,
        formatted: formattedLocationDetails()
    }; // Join city, state and country names, only if they aren't empty

    function formattedLocationDetails(city = cityName, state = stateName, country = countryName) {
        return [city, state, country].filter(Boolean).filter(x => typeof x === 'string' && Boolean(x.trim())).join(", ");
    }

    // START: New workflow for modal dialog box to collect request details; This will replace the current prompt-based workflow
    // 1) Determine static context first (iconActionLocale, channel candidate, etc.)

    /**
     * Builds message lines for the request based on provided parameters.
     * @param context Object containing the parameters for building the message.
     * @param context.reason
     * @param context.details
     * @param context.lockLevel
     * @param context.closureStart
     * @param context.closureEnd
     * @param context.closureDirection
     * @param context.mapNoteConfirmed
     * @param context.requestedPHType
     * @param context.citySeedingName
     * @param context.satImagesFreshness
     * @param context.satImagesCity
     * @return {string[]} Array of message lines to be sent in the request.
     */
    function messageBuilder({ reason, details, lockLevel, closureStart, closureEnd, closureDirection, mapNoteConfirmed, requestedPHType, citySeedingName, satImagesFreshness, satImagesCity }) {
        let messageLines = [
            `**${translationsInfo[10]}**: [${userName}](<${userProfileUrl}>) (*${translationsInfo[11]}${userRank}*)`, // User
            `**${translationsInfo[12]}**: [${textSelection}](<${permalink}>)`, // Link
            `**${translationsInfo[14]}**: ${formattedLocationDetails() || "-"}`, // Location
            `**${translationsInfo[1]}**: ${reason || "-"}`, // Reason
        ];
        details && messageLines.push(`**${translationsInfo[7]}**: ${details}`); // Details
        let footerLines = ["", `-# Powered by [${[SCRIPT_NAME, SCRIPT_VERSION].join(" ")}](<${SCRIPT_URL}>) *updated by [DarkestWays](<${AUTHOR_URL}>)*`, " "]; // Footer

        switch (iconAction) {
            case ACTIONS.lock:
                messageLines.splice(3, 0, `**${translationsInfo[33]}**: ${translationsInfo[3]} ${lockLevel ?? "-"}`); // Lock: To level
                break;
            case ACTIONS.unlock:
                messageLines.splice(3, 0, `**${translationsInfo[34]}**: ${translationsInfo[3]} ${lockLevel ?? "-"}`); // Unlock: To level
                break;
            case ACTIONS.closure:
                messageLines.push(
                    `**${translationsInfo[54]}**: ${closureStart ?? "-"}`,
                    `**${translationsInfo[55]}**: ${closureEnd ?? "-"}`,
                    `**${translationsInfo[58]}**: ${closureDirection ?? "-"}`,
                    `**${translationsInfo[56]}**: ${mapNoteConfirmed === null ? "-" : (mapNoteConfirmed ? `${translationsInfo[59]}` : `${translationsInfo[60]}`)}`
                );
                break;
            case ACTIONS.hazard:
                messageLines.splice(3, 0, `**${translationsInfo[68]}**: ${requestedPHType === null ? "-" : (requestedPHType ? ICON_SRC[requestedPHType].title : "-")}`); // Permanent Hazard: Type
                break;
            case ACTIONS.city_seeding:
                messageLines.splice(3, 0, `**${translationsInfo[80]}**: ${citySeedingName || "-"}`);
                break;
            case ACTIONS.sat_images:
                messageLines.splice(2, 1, `**${translationsInfo[14]}**: ${formattedLocationDetails(satImagesCity) || "-"}`); // Location may need to be updated to the city selected for satellite imagery requests
                messageLines.splice(4, 0, `**${translationsInfo[100]}**: ${satImagesFreshness || "-"}`);
                break;
            default:
                break;
        }

        return [...messageLines, ...footerLines];
    }

    const modalResult = await collectRequestViaModal(iconAction, {
        permalink,
        textSelection,
        locationDetails,
        requiredRank,
        suggestedLockLevel: shouldBeLockedAt,
        iconActionLocale,
        basePreviewBuilder: ({ reason, details, lockLevel, closureStart, closureEnd, closureDirection, mapNoteConfirmed, requestedPHType, citySeedingName, satImagesFreshness, satImagesCity }) => {
            let phRankLevel = requestedPHType ? getRequiredRankForPH(requestedPHType) : 0;
            let citySeedingRankLevel = citySeedingName ? getRequiredRankForSeedingCities() : 0;
            let satImageRankLevel = satImagesFreshness ? getRequiredRankForSatImages() : 0;
            let shieldsRankLevel = [ACTIONS.shields].includes(iconAction) ? getRequiredRankForShields() : 0;
            let requiredRankLevel = Math.max(lockLevel, phRankLevel, citySeedingRankLevel, satImageRankLevel, shieldsRankLevel, requiredRank);
            const editorRankIcon = EDITOR_RANK_ICONS[requiredRankLevel] || EDITOR_RANK_ICONS[1];
            const editorRankText = `(${translationsInfo[11]}${requiredRankLevel}) - ${iconActionLocale}`;
            const editorRankHeader = `### ${editorRankText}`; // L; `(LX) - Action`

            LOG.debug(`Computed required rank level for preview: ${requiredRankLevel} (Lock: ${lockLevel}, PH: ${phRankLevel}, City Seeding: ${citySeedingRankLevel}, Sat Image: ${satImageRankLevel}, Shields: ${shieldsRankLevel}, Base Required: ${requiredRank})`);
            LOG.debug(`Preview details: reason=${reason}, details=${details}, lockLevel=${lockLevel}, closureStart=${closureStart}, closureEnd=${closureEnd}, closureDirection=${closureDirection}, mapNoteConfirmed=${mapNoteConfirmed}, requestedPHType=${requestedPHType}, citySeedingName=${citySeedingName}, satImagesFreshness=${satImagesFreshness}, satImagesCity=${satImagesCity}`);

            let previewLines = [
                ...messageBuilder({ reason, details, lockLevel, closureStart, closureEnd, closureDirection, mapNoteConfirmed, requestedPHType, citySeedingName, satImagesFreshness, satImagesCity })
            ];
            // Build same structure you later send to Discord
            // Try getting a preview HTML using discord-markdown, but if it fails, just return the text preview.
            try {
                // noinspection CssUnresolvedCustomProperty
                const previewHtml = `
                <div style="display: flex; flex-direction: row; gap: 1rem; justify-content: space-between; align-items:flex-start; background-color: var(--background_variant, #333); color: var(--content_p1, #EEE); border-radius: 0.5rem; padding: 1rem; margin: 0.5rem;">
                    <div style="flex:0 0 auto; display:flex; align-items:center; justify-content:center;">
                        <img src="${editorRankIcon}" alt="${editorRankText} icon" title="${editorRankText}" style="width:calc(${ICON_HEIGHT} * 1.5); height:calc(${ICON_HEIGHT} * 1.5);" />
                    </div>
                    <div style="flex:1; margin-top: -0.35rem;">
                        <div class="wmestd-inline-flex-centered">
                            ${renderDiscordMarkdown(editorRankHeader, currentSelectedServerConfig.metadata.countryCode, {embed: true, cssModuleNames: { 'd-h3': 'wmestd-h3' }})}
                            <span role="img" aria-label="App" class="wmestd-d-bot-tag"><span class="wmestd-d-bot-tag-text">App</span></span><br>
                        </div>
                        <div>
                            ${renderDiscordMarkdown(previewLines.join("\n"), currentSelectedServerConfig.metadata.countryCode, {embed: true, cssModuleNames: { 'd-subtext': 'wmestd-subtitle' }})}
                        </div>
                    </div>
                </div>`;
                LOG.debug(`Preview HTML generated:\n${previewHtml}`);
                return {content: TRUSTED_TYPE_POLICY.createHTML(previewHtml), html: true};
            } catch (error) {
                LOG.error(`Error generating preview HTML: ${error}`);
                return {content: [editorRankHeader, ...previewLines].join("\n"), html: false};
            }
        }
    });
    LOG.debug("Modal Result: " + JSON.stringify(modalResult, null, 2));

    if (modalResult.cancelled) {
        if (!modalResult.dismissed) {
            WazeWrap.Alerts.warning(SCRIPT_NAME, translationsInfo[16]);//'Nothing sent'
        }
        return; // Exit early
    }

    // 2) Map normalised modal data by action type
    switch (iconAction) {
        case ACTIONS.lock:
        case ACTIONS.unlock: {
            channel = CHANNELS.editing;
            const requestedLock = modalResult.lockLevel;
            // This is if the requested lock level is higher than the computed required rank for the selected segments, we need to update it to the requested level
            requiredRank = requestedLock > requiredRank ? requestedLock : requiredRank;
            permalink = await buildPermalink({requestedLock});
            break;
        }

        case ACTIONS.validation: {
            channel = CHANNELS.editing;
            break;
        }

        case ACTIONS.closure:
        case ACTIONS.open: {
            channel = CHANNELS.closures;
            break;
        }

        case ACTIONS.hazard: {
            channel = CHANNELS.editing;
            let phRankLevel = getRequiredRankForPH(modalResult.requestedPHType);
            requiredRank = Math.max(phRankLevel, requiredRank);
            break;
        }

        case ACTIONS.city_seeding: {
            channel = CHANNELS.city_seeding;
            requiredRank = getRequiredRankForSeedingCities();
            break;
        }

        case ACTIONS.sat_images: {
            channel = CHANNELS.sat_images;
            requiredRank = getRequiredRankForSatImages();
            break;
        }

        case ACTIONS.shields: {
            channel = CHANNELS.editing;
            requiredRank = getRequiredRankForShields();
            break;
        }

        case ACTIONS.es_accept:
        case ACTIONS.es_reject:
        case ACTIONS.mur_solved:
        case ACTIONS.mur_rejected: {
            channel = CHANNELS.editing;
            break;
        }

        default: {
            LOG.error(`Unknown action type: ${iconAction}`);
            WazeWrap.Alerts.error(SCRIPT_NAME, `Unknown action type: ${iconAction}`);
            return;
        }
    }

    let finalMessageLines = messageBuilder({
        reason: modalResult.reason,
        details: modalResult.details,
        lockLevel: modalResult.lockLevel,
        closureStart: modalResult.closureStart,
        closureEnd: modalResult.closureEnd,
        closureDirection: modalResult.closureDirection,
        mapNoteConfirmed: modalResult.mapNoteConfirmed,
        requestedPHType: modalResult.requestedPHType,
        citySeedingName: modalResult.citySeedingName,
        satImagesFreshness: modalResult.satImagesFreshness,
        satImagesCity: modalResult.satImagesCity,
    });
    let TextToSend = finalMessageLines.join("\r\n");
    const countryCode = currentSelectedServerConfig.metadata.countryCode;

    if (DEBUG) {
        LOG.debug("Final message lines: " + JSON.stringify(finalMessageLines, null, 2));
        const previewHtml = `${renderDiscordMarkdown(TextToSend, countryCode, {embed: true, cssModuleNames: { 'd-subtext': 'wmestd-subtitle' }})}`;
        WazeWrap.Alerts.info(`${SCRIPT_NAME} Request Created`, previewHtml, true, true, 5000);
        WazeWrap.Alerts.info(`${SCRIPT_NAME} Permalink`, `<a href="${permalink}" target="_blank">${permalink}</a> `, false, true, 5000);
    }
    // END: New workflow for modal dialog to collect request details

    // Get the webhooks. TODO: Move this to a separate function that returns the webhook URL based on the selected server and channel.
    for (let destination in currentSelectedServerConfig) {
        if (!Object.hasOwn(SERVERS, destination)) { // Ignore the additional metadata we have added
            continue;
        }
        LOG.debug(`Processing Server Key: ${destination}, Channel: ${channel}, Icon Action: ${iconAction}`);
        switch (destination.toLowerCase()) {
            case SERVERS.discord: {
                let destinationServer = currentSelectedServerConfig[destination];
                const discordContent = replaceServerEmojisWithCodes(TextToSend, countryCode);

                let jsonPayload = {
                    "username": `(${translationsInfo[11]}${requiredRank}) - ${iconActionLocale}`, // L; `(LX) - Action`;
                    "avatar_url": EDITOR_RANK_ICONS[requiredRank],
                    "content": discordContent
                };

                // Add `thread_name` to the payload if the selected server is a forum type and the country name is not empty
                if (destinationServer[`type_${channel}`] === CHANNELS.forum) {
                    if (!countryName) {
                        WazeWrap.Alerts.error(SCRIPT_NAME, translationsInfo[16] + " Thread Name is empty!") // Nothing sent
                        break;
                    }
                    else {
                        jsonPayload = {
                            ...jsonPayload,
                            "thread_name": locationDetails.formatted
                        }
                    }
                }

                LOG.debug(jsonPayload);

                // "Sending request to Discord ..."
                if (DEBUG) {
                    WazeWrap.Alerts.info(`${SCRIPT_NAME} Sending Request`, JSON.stringify(jsonPayload, null, 2), false, true);
                    requestSent = true;
                }
                else {
                    GM_xmlhttpRequest({
                        method: "POST",
                        url: destinationServer[channel],
                        headers: {'Content-Type': 'application/json'},
                        data: JSON.stringify(jsonPayload),
                        onload: (response) => {
                            LOG.debug(response.responseText);
                            WazeWrap.Alerts.success(SCRIPT_NAME, translationsInfo[15]); // "Request Sent"
                            requestSent = true;
                        },
                        onerror: (error) => {
                            LOG.error(error);
                            WazeWrap.Alerts.error(SCRIPT_NAME, `${translationsInfo[62]}:\r\n${error} `);
                        }
                    });
                }
                break;
            }
            default:
                WazeWrap.Alerts.warning(SCRIPT_NAME, translationsInfo[16]); // 'Nothing sent'
        }
    }

} // constructRequest End

// Prepare the role of the icons
async function setupIconActions() {
    // Check if the required parameters are set in the Settings tab
    function checkNeededParams() {
        // Inits
        LOG.debug("Checking the needed parameters");
        let check = true;

        // Check all needed params
        for (let key in neededParams) {
            if (!LS.get(key)) {
                LOG.error(`Missing required parameter: ${key}`);
                check = false;
                break;
            }
        }

        return check;
    }

    async function clickHandler(event) {
        const $button = $(event.currentTarget);
        const iconAction = $button.attr('class');
        const iconData = $button.data();
        LOG.debug(`Clicked on icon: ${iconAction}`);

        async function _autoZoomToSelection() {
            if (!autoZoom) return;

            let currentZoomLevel, minZoomLevel;
            try {
                LOG.debug(`Auto zooming to selection for ${iconAction}: ${JSON.stringify(iconData)}`);
                const objectGeometry = iconData.affectedObject.geometry;
                const objectBBox = turf.bbox(objectGeometry);
                minZoomLevel = /** @type {import('wme-sdk-typings').ZoomLevel} */(Math.max(ACTION_MIN_ZOOM[iconAction], wmeSdk.Map.MIN_ZOOM_LEVEL));
                const maxZoomLevel = /** @type {import('wme-sdk-typings').ZoomLevel} */(Math.min(ACTION_MAX_ZOOM[iconAction], wmeSdk.Map.MAX_ZOOM_LEVEL));
                const zoomToExtent = iconData.zoomToExtent ?? false;

                LOG.debug(`Centering and zooming to object's extent: ${JSON.stringify(objectBBox)}, Required Min Zoom Level: ${minZoomLevel}`);
                await wmeSdk.Map.centerMapOnGeometry({geometry: objectGeometry});
                await (zoomToExtent ? wmeSdk.Map.zoomToExtent({bbox: objectBBox}) : wmeSdk.Map.setZoomLevel({zoomLevel: maxZoomLevel}));

                currentZoomLevel = await wmeSdk.Map.getZoomLevel();
                if (currentZoomLevel > maxZoomLevel) {
                    // This is higher than recommended zoom level for this action.
                    LOG.debug(`${translationsInfo[122].replace("{{current}}", currentZoomLevel).replace("{{recommended}}", maxZoomLevel)}`);
                }
                LOG.info(`Auto zoomed to level ${currentZoomLevel}`);
            } catch (e) {
                LOG.error(`Error auto zooming to selection: ${e}`);
                return; // Allow the request to proceed, even if zooming fails.
            }

            let waitFor = 125;
            if (currentZoomLevel < minZoomLevel) {
                // This is lower than recommended zoom level for this action.
                // Let's ask the user if they want to zoom in to the required level or cancel.
                // Rejects if the user cancels, so it must stay outside the try/catch above.
                const message = translationsInfo[98].replace("{{current}}", currentZoomLevel).replace("{{recommended}}", minZoomLevel);
                await new Promise((resolve, reject) => {
                    WazeWrap.Alerts.confirm(SCRIPT_NAME, `${message}\r\n\r\n<em>Hint: ${translationsInfo[99]}.</em>`,
                        () => resolve(),
                        () => reject(`Zoom level too low. Current: ${currentZoomLevel}, Required: ${minZoomLevel}`),
                        `${translationsInfo[59]}`, `${translationsInfo[60]}`
                    );
                });
                waitFor = 1000;
            }

            // Sleep for a short duration to allow Data Models to update.
            await new Promise((resolve) => setTimeout(resolve, waitFor));
        }

        async function _callConstructRequest() {
            try {
                await _autoZoomToSelection();
                await constructRequest(iconAction);
            } catch (e) {
                LOG.error(`Error sending request: ${e}`);
            }
        }

        if (checkNeededParams()) {
            LOG.debug(`Params have been set; Was a requestSent already? ${requestSent}`);
            if (requestSent) {
                LOG.info("Request already sent");
                WazeWrap.Alerts.confirm(SCRIPT_NAME, `${translationsInfo[17]}?`,
                    async () => { // Request already sent, send again
                        LOG.info("User wants to send again");
                        await _callConstructRequest();
                    }, () => LOG.warn("User cancelled sending again"),
                    `${translationsInfo[59]}`, `${translationsInfo[60]}`);
            }
            else {
                await _callConstructRequest();
            }
        }
        else {
            WazeWrap.Alerts.error(SCRIPT_NAME, translationsInfo[22]); // Missing settings, please set all the following dropdown in the left panel
            // Open the Userscripts Sidebar panel if it isn't already open, then open the settings tab.
            if (!$('#drawer [selected] .w-icon.w-icon-script').length) {
                $('.w-icon-script').trigger('click');
            }
            setTimeout(() => {
                // Find parent 'a' element of my settings image id and activate that
                $(`#${KEYS_IDS.WMESTDIconPrefix}-${KEYS_IDS.WMESTDSettings}`).closest('a').trigger('click');
            }, 200);

        }
    }

    if (!actionsLoaded) {
        $(document).on("click", `button[id|="${KEYS_IDS.WMESTDIconPrefix}"]`, clickHandler);
        // $(document).on("click", `img[id|="${KEYS_IDS.WMESTDIconPrefix}"]`, clickHandler); // May end up targeting other icons, so let's not do this for now.
        actionsLoaded ||= true;
    }
}

/**
 * Resolves a selector for the given panel and requested element.
 * @param root {Element|null} - The panel to search within.
 * @param reqElement {string|function|{hostElement: string, selector: string, shadow: boolean}} - The requested element to resolve.
 * If it's a string, it will be used as a normal selector.
 * If it's a function, it will be called with the panel as an argument and should return the target element. Future release.
 * If it's an object, it should have the following properties:
 * @param reqElement.hostElement {string} - The selector for the host element.
 * @param reqElement.selector {string} - The selector for the target element within the host.
 * @param reqElement.shadow {boolean} - Whether to look inside the shadow DOM of the host element.
 * @return {*|null}
 */
function resolveSelector(root, reqElement) {
    if (!root) return null;

    if (typeof reqElement === "string") return root.querySelector(reqElement); // previous behaviour for normal selectors

    if (typeof reqElement === "function") return reqElement(root); // in case we decide to pass a function to resolve the selector dynamically for some future feature

    // Otherwise, reqElement is an object with {hostElement: string, selector: string, shadow: boolean} where we want to target some shadow DOM element.
    const hostElement = root.querySelector(reqElement.hostElement);
    if (!hostElement) return null;

    const container = reqElement.shadow ? hostElement.shadowRoot : hostElement;
    return container?.querySelector(reqElement.selector) ?? null;
}

/**
 * Checks that the panel exists and every required selector resolves within it.
 * @param root {Element|null}
 * @param requiredSelectors {Array} - Same shapes as accepted by resolveSelector.
 * @return {boolean}
 */
function allSelectorsPresent(root, requiredSelectors) {
    return Boolean(root) && requiredSelectors.every((req) => Boolean(resolveSelector(root, req)));
}

/**
 * Clears the active issue and stops waiting for its panel when the Issue Tracker panel is closed.
 * The SDK can fire several "closed" events out of order (e.g. "unknown", or one for the previous panel after the next
 * one has already opened), and none when switching from a map update request to an edit suggestion.
 * So only a close event matching the active issue's type is honoured.
 * @param {{type: import('wme-sdk-typings').IssueTrackerType|"unknown"}} event
 */
async function issuePanelClosedHandler({type}) {
    if (type !== activeIssue?.type) {
        LOG.debug(`Issue panel closed (${type}) doesn't match the active issue (${activeIssue?.type ?? "none"}); Ignoring.`);
        return;
    }
    LOG.debug(`Issue panel closed (${type}); Resetting active issue.`);
    activeIssue = null;
    if (issuePanelObserver) {
        issuePanelObserver.disconnect();
        issuePanelObserver = null;
    }
}

/**
 * Sets up the action icons for the issue panel based on the provided ID and type.
 * @param {import('wme-sdk-typings').IssueTrackerPanelOpenedEvent} event
 * @param {String} event.id
 * @param {import('wme-sdk-typings').IssueTrackerType} event.type
 * @return {Promise<void>}
 */
async function setupIssuePanelActionIcons({id, type}) {
    LOG.debug(`Issue panel opened for ${type} (${id} - ${typeof id}). Setting up action icons, if needed.`);

    // Reset requestSent flag
    requestSent = false;

    /*
     * Contract for each issue type entry:
     *   panelSelector, requiredSelectors: where the action icons are injected.
     *   shouldAddIcons(): whether icons apply to this issue (optional).
     *   addIcons(panel): injects the icons.
     *   getSummary(): short, single-line description of the issue, stored in `activeIssue.summary` and shown in requests. May be async. Returns "" if unavailable.
     */
    const ISSUE_ICON_CONFIG = {
        [ISSUE_TYPES.map_update_request]: {
            panelSelector: ISSUE_PANEL_SELECTORS.map_update_request,
            requiredSelectors: ['div[class^="controlsContainer"]'],
            getSummary: async () => {
                const mur = await wmeSdk.DataModel.MapUpdateRequests.getById({mapUpdateRequestId: Number(id)});
                if (!mur) return "";
                const description = `${mur.description ? "with" : "w/o"} description`.trim();
                const details = await wmeSdk.DataModel.MapUpdateRequests.getUpdateRequestDetails({mapUpdateRequestId: Number(id)}).catch(() => null);
                const commentCount = details?.comments?.length;

                return [
                    `${getIssueSubtypeL18n(type, mur.updateRequestType)} (${id}) - ${description}`,
                    commentCount ? `${commentCount} comment${commentCount === 1 ? "" : "s"}` : null,
                    `reported ${formatTimeAgo(mur.reportedOn)}`,
                ].filter(Boolean).join(", ");
            },
            shouldAddIcons: async () => { // We will check if the MUR is open and not editable by the user before adding icons
                const mur = await wmeSdk.DataModel.MapUpdateRequests.getById({mapUpdateRequestId: Number(id)});
                return Boolean(mur && mur.isOpen && !mur.isEditable);
            },
            addIcons: async (panel) => {
                await _addMurIcons(panel.querySelector('div[class^="controlsContainer"]'));
            }
        },
        [ISSUE_TYPES.edit_suggestion]: {
            panelSelector: ISSUE_PANEL_SELECTORS.edit_suggestion,
            requiredSelectors: ['div[class^="controlsContainer"]'],
            getSummary: async () => {
                const es = await wmeSdk.DataModel.EditSuggestions.getById({editSuggestionId: id});
                let editor;
                if (es && es.modificationData && es.modificationData.createdBy) {
                    editor = await wmeSdk.DataModel.Users.getByUserName({userName: es.modificationData.createdBy});
                }
                return es ? `${es.suggestions.length} suggestion${es.suggestions.length === 1 ? "" : "s"}${editor ? ` by ${editor.userName}(${editor.rank + 1})` : ""}` : "";
            },
            shouldAddIcons: async () => {
                // Determine if icons should be added for edit_suggestion
                // Rule 1: Must be an open ES
                // Rule 2: Must not be in an editable area for the user
                // Rule 3: If Rule 2 is false, then check if any of the edits require higher Rank editor to act.
                const es = await wmeSdk.DataModel.EditSuggestions.getById({editSuggestionId: id});
                if (!es) return false;

                // Rule 1: Must be an open ES
                const esIsOpen = [ES_STATUS.open, ES_STATUS.open_and_closed].includes(es.status);
                LOG.debug(`\tEdit Suggestion status: ${es.status}, isOpen: ${esIsOpen}`);
                if (!esIsOpen) return false;

                // Pre-emptively add lockRanks to the active issue for later use in getRequiredRank() calls, here and elsewhere.
                issue.lockRanks = await getEditSuggestionLockRanks(es);

                // Rule 2: Must not be in an editable area for the user
                const esIsEditable = userEditableAreas.some((uea) => turf.booleanContains(uea.geometry, turf.bboxPolygon(es.bbox)));
                LOG.debug(`\tEdit Suggestion isEditable: ${esIsEditable}`);
                if (!esIsEditable) return true;

                // Rule 3: In an editable area, check if acting on any open suggestion requires a higher rank than userRank
                const requiredRank = getRequiredRank(issue.lockRanks, ACTIONS.es_accept); // ES Rejection will have same rank requirement.
                LOG.debug(`\tEdit Suggestion requiredRank: ${requiredRank}, userRank: ${userRank}`);
                return requiredRank > userRank;
            },
            addIcons: async (panel) => {
                await _addEditSuggestionIcons(panel.querySelector('div[class^="controlsContainer"]'));
            }
        }
        // Add new issue types here only — no other code changes needed
    };

    const issue = {id, type, summary: "", lockRanks: []};
    activeIssue = issue;
    // Another issue opening, or the panel closing, supersedes this setup
    const isStale = () => activeIssue !== issue;
    // The summary may need async data (e.g. fetched details); fill it in unless another issue became active meanwhile.
    Promise.resolve()
        .then(() => ISSUE_ICON_CONFIG[type]?.getSummary?.())
        .then((summary) => {
            issue.summary = summary ?? "";
        })
        .catch((e) => LOG.error(`\tError getting summary for ${type} (${id}): ${e}`));

    function _resetIssuePanelContainer(){
        LOG.debug("Resetting various issue panel containers that we may have created previously...");
        const $murIconContainerDiv = $(`#${KEYS_IDS.WMESTDMurIconContainer}`);
        if ($murIconContainerDiv.length > 0) {
            LOG.debug("\tMUR container found; Removing it.");
            $murIconContainerDiv.remove();
        }
        else {
            LOG.debug("\tMUR container not found; No need to remove it.");
        }

        const $esIconContainerDiv = $(`#${KEYS_IDS.WMESTDESIconContainer}`);
        if ($esIconContainerDiv.length > 0) {
            LOG.debug("\tES container found; Removing it.");
            $esIconContainerDiv.remove();
        }
        else {
            LOG.debug("\tES container not found; No need to remove it.");
        }
    }

    async function _addMurIcons(element){
        LOG.debug("Adding MUR icons to the Map Update Request issue panel.");
        const mur = await wmeSdk.DataModel.MapUpdateRequests.getById({mapUpdateRequestId: Number(id)});
        if (isStale()) return;
        const $controlsContainerDiv = $(element);
        const $murIconContainerDiv = $controlsContainerDiv.children(`div#${KEYS_IDS.WMESTDMurIconContainer}`);
        const $solvedIcon = getActionIcon(ACTIONS.mur_solved, "to").data({affectedObject: mur, affectedObjectType: type, zoomToExtent: false});
        const $rejectedIcon = getActionIcon(ACTIONS.mur_rejected, "to").data({affectedObject: mur, affectedObjectType: type, zoomToExtent: false});

        // Original controls container is a block element, so we must change it to inline-flex to allow the MUR icons to be displayed inline with the existing controls.
        $controlsContainerDiv.css({
            display: 'inline-flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
            gap: '0.5rem',
        });

        if ($murIconContainerDiv.length === 0) {
            LOG.debug(`\tMUR container not found; Adding MUR icons directly into the controls container.`);
            $(`#${KEYS_IDS.WMESTDMurIconContainer}`).remove();
            const $murContainer = $(`<div id="${KEYS_IDS.WMESTDMurIconContainer}" style="display: inline-flex; justify-content: flex-end; align-items: center; gap: 0.5rem; margin: 0;"></div>`);
            $murContainer.append($solvedIcon, $rejectedIcon);
            $controlsContainerDiv.prepend($murContainer);
        }
        else {
            LOG.debug(`\tMUR container found; Adding MUR icons inside the container.`);
            $murIconContainerDiv.append($solvedIcon, $rejectedIcon);
        }
        LOG.debug('\tMUR icons added');
    }

    async function _addEditSuggestionIcons(element){
        LOG.debug("Adding Edit Suggestion icons to the Edit Suggestion issue panel.");
        const es = await wmeSdk.DataModel.EditSuggestions.getById({editSuggestionId: id});
        if (isStale()) return;
        // ES objects don't have geometry, so add one only if it doesn't exist (in case SDK provides this in future)
        es.geometry = es.geometry ? es.geometry : turf.bboxPolygon(es.bbox).geometry;
        const $controlsContainerDiv = $(element);
        const $esIconContainerDiv = $controlsContainerDiv.children(`div#${KEYS_IDS.WMESTDESIconContainer}`);
        const $esAcceptIcon = getActionIcon(ACTIONS.es_accept, "to").data({affectedObject: es, affectedObjectType: type, zoomToExtent: true});
        const $esRejectIcon = getActionIcon(ACTIONS.es_reject, "to").data({affectedObject: es, affectedObjectType: type, zoomToExtent: true});

        // Original controls container is a block element, so we must change it to inline-flex to allow the MUR icons to be displayed inline with the existing controls.
        $controlsContainerDiv.css({
            display: 'inline-flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
            gap: '0.5rem',
        });

        if ($esIconContainerDiv.length === 0) {
            LOG.debug(`\tEdit Suggestion container not found; Adding Edit Suggestion icons directly into the controls container.`);
            $(`#${KEYS_IDS.WMESTDESIconContainer}`).remove();
            const $esContainer = $(`<div id="${KEYS_IDS.WMESTDESIconContainer}" style="display: inline-flex; justify-content: flex-end; align-items: center; gap: 0.5rem; margin: 0;"></div>`);
            $esContainer.append($esAcceptIcon, $esRejectIcon);
            $controlsContainerDiv.prepend($esContainer);
        }
        else {
            LOG.debug(`\tEdit Suggestion container found; Adding Edit Suggestion icons inside the container.`);
            $esIconContainerDiv.append($esAcceptIcon, $esRejectIcon);
        }
        LOG.debug('\tEdit Suggestion icons added');
    }

    async function setupIssuePanelIcons(issueId, issueType) {
        // Check if the issue type has a configuration
        const config = ISSUE_ICON_CONFIG[issueType];
        if (!config) {
            LOG.warn(`\tNo icon configuration found for issue type: ${issueType}`);
            return null;
        }

        await waitForMapDataLoaded();
        if (isStale()) return;

        if (!(await config.shouldAddIcons())) {
            LOG.debug(`\tPre-conditions not met; Skipping adding icons.`);
            return;
        }
        if (isStale()) return;

        const findIssuePanel = () => overlayContainer.querySelector(config.panelSelector);

        // Returns the panel only when it exists and every required selector is present
        function getReadyPanel() {
            const panel = findIssuePanel();
            return allSelectorsPresent(panel, config.requiredSelectors) ? panel : null;
        }

        async function addIconsTo(panel) {
            try {
                _resetIssuePanelContainer();
                await config.addIcons(panel);
            } catch (e) {
                LOG.error(`\tError adding icons for ${issueType}: ${e}`);
            }
            await setupIconActions();
        }

        const readyPanel = getReadyPanel();
        if (readyPanel) {
            LOG.debug(`\tIssue panel and all required selectors found for ${issueType}.`);
            await addIconsTo(readyPanel);
            return;
        }

        LOG.debug(`\tIssue panel for ${issueType} ${findIssuePanel() ? "found, but required selectors missing" : "not found"}; Setting up MutationObserver.`);
        issuePanelObserver = new MutationObserver(async (_mutations, observer) => {
            const panel = getReadyPanel();
            if (!panel) {
                LOG.debug(`\tIssue panel/selectors for ${issueType} still not ready; Waiting for next mutation.`);
                return;
            }
            LOG.debug(`\tIssue panel and required selectors found; Disconnecting observer.`);
            observer.disconnect();
            issuePanelObserver = null;
            await addIconsTo(panel).catch((e) => LOG.error(`\tError setting up ${issueType} icons: ${e}`));
        });
        issuePanelObserver.observe(overlayContainer, {childList: true, subtree: true});
    }

    // Disconnect existing observer
    if (issuePanelObserver) {
        LOG.debug("\tDisconnecting existing issue panel observer before setting up a new one.");
        issuePanelObserver.disconnect();
        issuePanelObserver = null;
    }

    // Get the main overlay container, which would normally always exist.
    const overlayContainer = document.getElementsByClassName('overlay-container')[0];
    if (!overlayContainer) {
        LOG.warn("\tOverlay container not found; Cannot set up issue panel icons.");
        return null;
    }

    LOG.debug(`\tParent overlay container exists; Waiting briefly to ensure issue panel is fully rendered before adding icons.`);
    // Sleep is necessary since the issue panel may not be fully rendered or other scripts may be modifying the DOM. We will wait for 150ms before attempting to add icons.
    setTimeout(() => {
        setupIssuePanelIcons(id, type).catch((e) => LOG.error(`\tError setting up ${type} icons: ${e}`));
    }, 150);
}

async function setupEditPanelActionIcons() {
    LOG.debug("Selection changed, setting up action icons if needed.");

    // A newer selection change supersedes this one; checked after each await to avoid duplicate icons
    const generation = ++editPanelGeneration;
    const isStale = () => generation !== editPanelGeneration;

    // Reset requestSent flag
    requestSent = false;

    const FEATURE_ICON_CONFIG = {
        [FEATURES.segment]: {
            editorSelector: FEATURE_EDITOR_SELECTORS.segment,
            requiredSelectors: [EDIT_SECTION_SELECTORS.lock_levels, EDIT_SECTION_SELECTORS.closures, EDIT_SECTION_SELECTORS.alt_streets_label],
            addIcons: async (panel) => {
                _addLockIcons(panel.querySelector(EDIT_SECTION_SELECTORS.lock_levels));
                _addClosureIcons(panel.querySelector(EDIT_SECTION_SELECTORS.closures));
                await _addPHIcons(panel.querySelector(EDIT_SECTION_SELECTORS.lock_levels));
                await _addCitySeedingIcons(panel.querySelector(EDIT_SECTION_SELECTORS.alt_streets_label));
                await _addShieldsIcons(panel.querySelector(EDIT_SECTION_SELECTORS.alt_streets_label));
            }
        },
        [FEATURES.map_comment]: {
            editorSelector: FEATURE_EDITOR_SELECTORS.map_comment,
            requiredSelectors: [EDIT_SECTION_SELECTORS.lock_levels, EDIT_SECTION_SELECTORS.map_comment_header,
                {hostElement: EDIT_SECTION_SELECTORS.map_comment_header, selector: "div.wz-section-header", shadow: true}],
            addIcons: async (panel) => {
                _addLockIcons(panel.querySelector(EDIT_SECTION_SELECTORS.lock_levels));
                await _addPHIcons(panel.querySelector(EDIT_SECTION_SELECTORS.lock_levels));
                await _addSatImageryIcons(panel.querySelector(EDIT_SECTION_SELECTORS.map_comment_header));
            }
        },
        [FEATURES.venue]: {
            editorSelector: FEATURE_EDITOR_SELECTORS.venue,
            requiredSelectors: [EDIT_SECTION_SELECTORS.lock_levels],
            addIcons: (panel) => {
                _addLockIcons(panel.querySelector(EDIT_SECTION_SELECTORS.lock_levels));
            }
        },
        // Add new features here only — no other code changes needed
    };

    async function _resetEditPanelContainer(editPanel) {
        LOG.debug("Resetting various edit panel containers that we may have created previously...");

        // Look up everything async first, so the DOM changes below happen in one synchronous pass
        let hasAlternateStreets = false;
        if (selectedFeatures.objectType === FEATURES.segment) {
            try {
                hasAlternateStreets = (await getAllAlternateStreets(await getSegments(selectedFeatures.ids))).length > 0;
            } catch (e) {
                LOG.error(`\tError while retrieving alternate streets: ${e}`);
            }
        }
        if (isStale()) return;

        const $lockContainerDiv = $(`#${KEYS_IDS.WMESTDLockContainer}`);
        if ($lockContainerDiv.length > 0) {
            LOG.debug("\tLock container found; Removing it.");
            $lockContainerDiv.remove();
        }
        else {
            LOG.debug("\tLock container not found; No need to remove it.");
        }
        // Now add it back in the correct place, after the lock levels section
        LOG.debug("\tAdding lock container after the lock levels section.");
        $(editPanel.querySelector(EDIT_SECTION_SELECTORS.lock_levels)).after(`<div id="${KEYS_IDS.WMESTDLockContainer}" style="display: flex; justify-content: flex-start; align-items: center; gap: 0.5rem; margin: 0.5rem 0 0.5rem 0;"></div>`);

        // Reset/Unwrap Alt Streets Label container
        const $altStreetsLabelContainerDiv = $(`#${KEYS_IDS.WMESTDAltStreetsLabelContainer}`);
        const $altStreetsLabel = $(editPanel.querySelector(EDIT_SECTION_SELECTORS.alt_streets_label));
        if ($altStreetsLabelContainerDiv.length > 0 && $altStreetsLabel.length > 0) {
            LOG.debug(`\tAlt Streets Label container found; Unwrapping it.`);
            $altStreetsLabel.unwrap(`#${KEYS_IDS.WMESTDAltStreetsLabelContainer}`); // Unwrap the container from the alt streets label section
            // Also remove City-Seeding and Shields icons if they are present, since we will re-add them later
            $(`#${KEYS_IDS.WMESTDCitySeeding}`).remove();
            $(`#${KEYS_IDS.WMESTDShields}`).remove();
        }
        else {
            LOG.debug(`\tAlt Streets Label container not found; No need to unwrap it.`);
        }
        // Now wrap the alt streets label again; We can only add this if a segment is selected, since we need to check if it has alternate street IDs or not.
        try {
            LOG.debug(`\tWrapping Alt Streets Label container if it is present? ${$altStreetsLabel.length > 0 ? "Yes" : "No"}.`);
            if ($altStreetsLabel.length > 0 && selectedFeatures.objectType === FEATURES.segment) {
                let containerStyle = "display: flex; align-items: center; justify-content: flex-end;";
                if (!$altStreetsLabel.is(':visible') && !hasAlternateStreets) { // If the alt streets label is not visible and there are no alternate street IDs, we need to add a negative margin to the container to avoid extra space.
                    LOG.debug("\tAlt Streets Label is not visible and there are no alternate street IDs; Adding negative margin to the container.");
                    containerStyle += ' margin-bottom: -2rem;';
                }
                else {
                    containerStyle += ' margin-bottom: 0.5rem;';
                }
                $altStreetsLabel.wrap(`<div id="${KEYS_IDS.WMESTDAltStreetsLabelContainer}" style="${containerStyle}"></div>`);
            }
        } catch (e) {
            LOG.error(`\tError while wrapping Alt Streets Label container: ${e}`);
        }

        LOG.debug("\tRemoving Sat Imagery container if present.");
        $(`#${KEYS_IDS.WMESTDSatImages}`).remove();

        LOG.debug("\tEdit panel containers have been reset, if present.");
    }

    function _addLockIcons(element) {
        LOG.debug("Adding lock icons to the edit panel");
        const $lockContainerDiv = $(element).siblings(`div#${KEYS_IDS.WMESTDLockContainer}`);
        const $unlockIcon = getActionIcon(ACTIONS.unlock);
        const $relockIcon = getActionIcon(ACTIONS.lock);
        if ($lockContainerDiv.length === 0) {
            LOG.debug(`\tLock container not found; Adding lock icons directly after the lock levels section.`);
            $(`#${KEYS_IDS.WMESTDLock}`).remove();
            const $lockContainer = $(`<div id="${KEYS_IDS.WMESTDLock}" style="display: inline-block;"></div>`);
            $lockContainer.append($unlockIcon, '&nbsp;', $relockIcon);
            $(element).after($lockContainer);
        }
        else {
            LOG.debug(`\tLock container found; Adding lock icons inside the container.`);
            $lockContainerDiv.append($unlockIcon, $relockIcon);
        }
        LOG.debug('\tLock icons added');
    }

    async function _addPHIcons(element) {
        LOG.debug("Adding PH icons to the edit panel, next to existing lock icons");

        // First get the selected features: Could be a segment, multiple segments or a map comment
        // Single segment selection is easy, since there is only one geometry to consider.
        // Map Comments are always singular, hence also simple to get its geometry
        // Multiple segment selections are complicated, since we must first merge all their geometries!!
        // First, lets focus on map comments only.
        let selectedFeature;
        if (selectedFeatures.objectType === FEATURES.map_comment) {
            try {
                selectedFeature = await wmeSdk.DataModel.MapComments.getById({mapCommentId: selectedFeatures.ids[0]});
            } catch (e) {
                LOG.error(`\tError while getting affected features: ${e}`);
            }
        }

        const affectedObject = selectedFeatures.objectType === FEATURES.map_comment ? selectedFeature : (await getSegment(selectedFeatures.ids[0]));
        if (isStale()) return;

        const $lockContainerDiv = $(element).siblings(`div#${KEYS_IDS.WMESTDLockContainer}`);
        const $iconContainer = $(`<div id="${KEYS_IDS.WMESTDPHazard}" style="display: inline-block;"></div>`);
        const $hazardIcon = getActionIcon(ACTIONS.hazard).data({affectedObject, affectedObjectType: selectedFeatures.objectType, zoomToExtent: true});
        if ($lockContainerDiv.length === 0) {
            LOG.debug(`\tLock container not found; Adding PH icons directly after the lock levels section.`);
            $(`#${KEYS_IDS.WMESTDPHazard}`).remove();
            $iconContainer.append($hazardIcon);
            $(element).after($iconContainer);
        }
        else {
            LOG.debug(`\tLock container found; Adding PH icons inside the container.`);
            $lockContainerDiv.append($hazardIcon);
        }
        LOG.debug('\tPH icons added');
    }

    async function _addSatImageryIcons(element) {
        try {
            // Only add Sat Imagery icons if the selected feature is an area map comment.
            const mapComment = await wmeSdk.DataModel.MapComments.getById({mapCommentId: selectedFeatures.ids[0]});
            if (isStale()) return;
            if (!mapComment || mapComment.isPoint) {
                LOG.debug("Selected feature is not an area map comment; Not adding Sat Imagery icons.");
                return;
            }

            LOG.debug("Adding Sat Imagery icons to the edit panel, next to existing comment header");
            const $shadowSecHeader = $(element.shadowRoot.querySelector("div.wz-section-header"));
            const shadowHeaderBG = getComputedStyle($shadowSecHeader[0]).backgroundColor;
            LOG.debug(`\tCurrent Shadow DOM's BG: ${shadowHeaderBG}; Shadow DOM: ${$shadowSecHeader[0]}`);
            $shadowSecHeader.css({backgroundColor: `${rgb2hex(shadowHeaderBG)}00`, pointerEvents: 'none'});

            const $iconContainer = $(`<div id="${KEYS_IDS.WMESTDSatImages}" style="display: flex; align-items: center; justify-content: flex-end; margin-top: -3rem; margin-bottom: 1rem; padding-right: 1rem;"></div>`);
            $iconContainer.append(getActionIcon(ACTIONS.sat_images).data({affectedObject: mapComment, affectedObjectType: FEATURES.map_comment, zoomToExtent: true}));
            $(element).after($iconContainer);
            LOG.debug('\tSat Imagery icons added');
        } catch (e) {
            LOG.error(`\tCould not add Sat Imagery icons. ${e}`);
        }
    }

    async function _addCitySeedingIcons(element) {
        // Don't add City Seeding button, if:
        // more than one segment have been selected, or
        // selected segment has its city set already, or
        // current editor's rank is at or above the required rank for City Seeding.

        if (selectedFeatures.ids.length !== 1 || userRank >= getRequiredRankForSeedingCities()) {
            LOG.debug("More than one segment selected or user rank is at or above the required rank for City Seeding; Not adding City Seeding icons.");
            return;
        }

        try {
            LOG.debug("Adding City Seeding icons to the edit panel");
            const segment = await getSegment(selectedFeatures.ids[0]);
            const primaryStreet = segment.primaryStreetId ? await wmeSdk.DataModel.Streets.getById({streetId: segment.primaryStreetId}) : null;
            const city = primaryStreet && primaryStreet.cityId ? await wmeSdk.DataModel.Cities.getById({cityId: primaryStreet.cityId}) : null;
            if (isStale()) return;

            // If there are no alternateStreetIds, we can add City Seeding icons.
            // Assumption: If there are alternateStreetIds, the segment is already seeded with a city.
            if (segment.alternateStreetIds && segment.alternateStreetIds.length > 0) {
                LOG.debug("\tSelected segment has alternate street IDs; Not adding City Seeding icons.");
                return;
            }

            if (city && !city.isEmpty) {
                LOG.debug(`\tSelected segment's primary street has a non-empty city: ${city.name}; Not adding City Seeding icons.`);
                return;
            }

            const $element = $(element);
            const $altStreetsLabelContainerDiv = $element.parent(`div#${KEYS_IDS.WMESTDAltStreetsLabelContainer}`);
            const $iconContainer = $(`<div id="${KEYS_IDS.WMESTDCitySeeding}" style="display: inline-block;"></div>`);
            const $citySeedingIcon = getActionIcon(ACTIONS.city_seeding).data({affectedObject: segment, affectedObjectType: FEATURES.segment, zoomToExtent: true});
            let containerStyle = `display: flex; align-items: center; justify-content: flex-end; margin-bottom: ${$element.is(':visible') ? '0.5rem' : '-2rem'};`;

            $iconContainer.append($citySeedingIcon);
            if ($altStreetsLabelContainerDiv.length === 0) {
                LOG.debug(`\tAlt Streets Label container not found; Adding City Seeding icons directly after the alt streets label section, enclosing it in a flex container.`);
                $element.wrap(`<div id="${KEYS_IDS.WMESTDAltStreetsLabelContainer}" style="${containerStyle}"></div>`).after($iconContainer);
            }
            else {
                LOG.debug(`\tAlt Streets Label container found; Adding City Seeding icons inside the container.`);
                $altStreetsLabelContainerDiv.append($iconContainer);
            }
            LOG.debug('\tCity Seeding icons added');
        } catch (e) {
            LOG.error(`\tCould not add City Seeding icons. ${e}`);
        }
    }

    async function _addShieldsIcons(element) {
        // Don't add Shields button, if:
        // current editor's rank is at or above the required rank for Shields.
        if (userRank >= getRequiredRankForShields()) {
            LOG.debug("User rank is at or above the required rank for Shields; Not adding Shields icons.");
            return;
        }
        try {
            LOG.debug("Adding Shields icons to the edit panel");
            const $element = $(element);
            const segment = await getSegment(selectedFeatures.ids[0]);
            if (isStale()) return;
            const $altStreetsLabelContainerDiv = $element.parent(`div#${KEYS_IDS.WMESTDAltStreetsLabelContainer}`);
            const $iconContainer = $(`<div id="${KEYS_IDS.WMESTDShields}" style="display: inline-block;"></div>`);
            const $shieldsIcon = getActionIcon(ACTIONS.shields, "to").data({affectedObject: segment, affectedObjectType: FEATURES.segment, zoomToExtent: true});
            let containerStyle = "display: flex; align-items: center; justify-content: flex-end;";

            $iconContainer.append($shieldsIcon);
            if (!$element.is(':visible') && !segment.alternateStreetIds?.length) { // If the alt streets label is not visible and there are no alternate street IDs, we need to add a negative margin to the container to avoid extra space.
                LOG.debug("\tAlt Streets Label is not visible and there are no alternate street IDs; Adding negative margin to the container.");
                containerStyle += ' margin-bottom: -2rem;';
            }
            else {
                containerStyle += ' margin-bottom: 0.5rem;';
            }
            if ($altStreetsLabelContainerDiv.length === 0) {
                LOG.debug(`\tAlt Streets Label container not found; Adding Shields icons directly after the alt streets label section, enclosing it in a flex container.`);
                $element.wrap(`<div id="${KEYS_IDS.WMESTDAltStreetsLabelContainer}" style="${containerStyle}"></div>`).after($iconContainer);
            }
            else {
                LOG.debug(`\tAlt Streets Label container found; Adding Shields icons inside the container.`);
                $altStreetsLabelContainerDiv.append($iconContainer);
            }
            LOG.debug('\tShields icons added');
        } catch (e) {
            LOG.error(`\tCould not add Shields icons. ${e}`);
        }
    }

    function _addClosureIcons(element) {
        LOG.debug("Adding closure icons to the edit panel");
        let $clDiv = $(element);
        $(`#${KEYS_IDS.WMESTDClosures}`).remove();
        const $closureContainer = $(`<div id="${KEYS_IDS.WMESTDClosures}" style="display: flex; justify-content: flex-start; align-items: center; gap: 1rem; margin-bottom: 0.5rem;"></div>`);
        $closureContainer.append(getActionIcon(ACTIONS.closure, "to add"), getActionIcon(ACTIONS.open, "to"));
        $clDiv.before($closureContainer);
        $clDiv.height("auto");
        LOG.debug('\tClosure icons added');
    }

    async function setupIconsForFeature(selectedFeatures, editPanel) {
        if (isStale()) return null;

        const featureType = selectedFeatures.objectType;
        const config = FEATURE_ICON_CONFIG[featureType];

        if (!config) {
            LOG.warn(`Unsupported feature type: ${featureType}; Not adding action icons.`);
            return null;
        }

        if (allSelectorsPresent(editPanel, config.requiredSelectors)) {
            LOG.debug(`All required selectors found for ${featureType}.`);
            try {
                await _resetEditPanelContainer(editPanel);
                if (isStale()) return;
                await config.addIcons(editPanel);
            } catch (e) {
                LOG.error(`Error adding icons for ${featureType}: ${e}`);
            }
            await setupIconActions();
            return;
        }

        LOG.debug(`Not all required selectors found for ${featureType}. Required selectors: ${config.requiredSelectors.map((req) => JSON.stringify(req)).join(", ")}; Setting up MutationObserver.`);
        const observeTarget = editPanel.querySelector(config.editorSelector) ?? editPanel;
        editPanelObserver = new MutationObserver(async (_mutations, observer) => {
            LOG.debug(`MutationObserver triggered for ${featureType} edit panel.`);
            if (allSelectorsPresent(editPanel, config.requiredSelectors)) {
                LOG.debug(`Required selectors found; Disconnecting observer.`);
                observer.disconnect();
                editPanelObserver = null;
                try {
                    await _resetEditPanelContainer(editPanel);
                    if (isStale()) return;
                    await config.addIcons(editPanel);
                    await setupIconActions();
                } catch (e) {
                    LOG.error(`Error adding icons for ${featureType}: ${e}`);
                }
            }
            else {
                LOG.debug(`Required selectors still not found for ${featureType}. Waiting for next mutation.`);
            }
        });
        editPanelObserver.observe(observeTarget, { childList: true, subtree: true });
    }

    // Disconnect existing observer
    if (editPanelObserver) {
        LOG.debug("Disconnecting existing edit panel observer before setting up a new one.");
        editPanelObserver.disconnect();
        editPanelObserver = null;
    }

    // Now get current selection to check whether we need to add icons
    const selectedFeatures = await wmeSdk.Editing.getSelection();
    if (isStale()) return null;
    LOG.debug(selectedFeatures);

    // Only proceed if one or more supported features are selected.
    if (!selectedFeatures || !Object.values(FEATURES).includes(selectedFeatures.objectType) || !selectedFeatures.ids) {
        LOG.debug("No supported features selected; No action required.");
        return null;
    }

    // Check if edit panel exists; generally it should though many scripts modify DOM
    const editPanel = document.getElementById(PARENT_EDIT_PANEL_ID);
    if (!editPanel) { // Normally this would not happen.
        LOG.warn(`Edit panel with ID ${PARENT_EDIT_PANEL_ID} not found.`);
        return null;
    }

    LOG.debug(`Setting up action icons for selected feature type: ${selectedFeatures.objectType}; Waiting briefly to ensure edit panel is fully rendered before adding icons.`);
    // Sleep is necessary since selection switch, without a deselection, triggers the event twice in quick succession, and the edit panel may not be fully rendered yet, or it contains old DOM elements.
    setTimeout(() => {
        setupIconsForFeature(selectedFeatures, editPanel).catch((e) => LOG.error(`Error setting up action icons: ${e}`));
    }, 150);
}

async function segmentChangeHandler({affectedObject}) {
    try {
        const segment = await getSegment(affectedObject.objectId);
        let $citySeedingContainer = $(`#${KEYS_IDS.WMESTDAltStreetsLabelContainer}`);

        function toggleCitySeedingIcons(show) {
            // Break early if there is no container present for some reason
            if ($citySeedingContainer.length === 0) {
                LOG.debug("No City Seeding container found in the edit panel; No action required.");
                return;
            }

            const $altStreetsLabelVisible = $citySeedingContainer.find('wz-label').is(':visible');
            $citySeedingContainer.find(`button[id="${KEYS_IDS.WMESTDIconPrefix}-${ACTIONS.city_seeding}"]`).toggle(show);
            $citySeedingContainer.css('margin-bottom', show ? `${$altStreetsLabelVisible ? '0.5rem' : '-2rem'}` : '0.5rem'); // Reset margin-bottom to default; if !show
        }

        // Break early if a segment isn't found
        if (!segment) {
            LOG.warn(`Segment with ID ${affectedObject.objectId} not found; No action required.`);
            return;
        }

        // If a segment has alternateStreetIds, we need to remove City Seeding icons.
        if (segment.alternateStreetIds && segment.alternateStreetIds.length > 0) {
            LOG.debug(`Segment ${segment.id} has alternate street IDs: ${segment.alternateStreetIds}; Show/Hide City Seeding icons.`);
            toggleCitySeedingIcons(!(segment.alternateStreetIds.length > 0));
        }
        else if (segment.primaryStreetId) {
            // If a segment has its primaryStreetId set and the City is not None, we need to remove City Seeding icons.
            const street = await wmeSdk.DataModel.Streets.getById({streetId: segment.primaryStreetId});
            const city = await wmeSdk.DataModel.Cities.getById({cityId: street.cityId});
            LOG.debug(`Primary street for segment ${segment.id} has empty or 'None' City?: ${city.isEmpty}`);
            toggleCitySeedingIcons(city.isEmpty);
        }
        else {
            LOG.debug(`Segment ${segment.id} has no primary street; Show/Hide City Seeding icons.`);
            toggleCitySeedingIcons(true);
        }
    } catch (e) {
        LOG.error(`Error in segmentChangeHandler: ${e}`);
    }
}

async function wmeEditHandler({affectedObjects}) {
    LOG.debug("Edit event detected, checking if icons need to be updated.");
    for (const affectedObject of affectedObjects) {
        if (affectedObject.objectType === FEATURES.segment) {
            await segmentChangeHandler({affectedObject});
        }
    }
}

async function wmeUndoHandler() {
    LOG.debug("Undo event detected, checking if icons need to be updated.");
    const selectedFeatures = await wmeSdk.Editing.getSelection();
    if (!selectedFeatures || selectedFeatures.objectType !== FEATURES.segment || !selectedFeatures.ids) {
        LOG.debug("No segment selected after undo, no action required.");
        return;
    }

    const segment = await getSegment(selectedFeatures.ids[0]);
    if (!segment) {
        LOG.warn(`Segment with ID ${selectedFeatures.ids[0]} not found after undo.`);
        return;
    }

    await segmentChangeHandler({affectedObject: {objectType: FEATURES.segment, objectId: segment.id}});
}

async function wmeSaveFinishedHandler({success}) {
    // When a save happens, and a MUR/ES panel is open, sometimes the added icons disappear.
    // This is likely due to the panel being re-rendered, and we need to re-add the icons.

    LOG.debug(`Save finished event detected, ${success ? "updating icons if it was successful." : "no action required, since it failed!"}.`);
    if (!success) {
        return;
    }

    // As a precaution, we will check if any features are selected, and if so, re-add the icons to the edit panel,
    // since they may have been removed due to the panel being re-rendered after save.
    const selectedFeatures = await wmeSdk.Editing.getSelection();
    if (!selectedFeatures || !Object.values(FEATURES).includes(selectedFeatures.objectType) || !selectedFeatures.ids) {
        LOG.debug("No features selected after save, no action required for edit panel icons.");
    }
    else {
        await setupEditPanelActionIcons();
    }

    // Now check if any of the Issue Panels are open, and if so, re-add the icons to them,
    // since they may have been removed due to the panel being re-rendered after save.
    // I only check for Issue Panel Selectors that have been configured, since there are many other panels that aren't currently supported due to lack of WME SDK support.
    for (const issuePanelSelector of Object.values(ISSUE_PANEL_SELECTORS)) {
        if (document.querySelector(issuePanelSelector) && activeIssue) {
            LOG.debug(`Issue Panel ${issuePanelSelector} is open with active issue ${activeIssue.id}, re-adding icons.`);
            // In WME SDK v2.387, IssueTracker.getOpenIssue() returns OpenIssue {id: string, type: IssueTrackerType}, but current v2.385 doesn't have this method.
            await setupIssuePanelActionIcons({id: activeIssue.id, type: activeIssue.type});
            break; // Only one issue panel can be open at a time, so we can break after finding the first one.
        }
    }
}

// Initialisation
function init() {

    wmeSdk = getWmeSdk({scriptId: SCRIPT_ID, scriptName: SCRIPT_NAME, mode: "async"});

    wmeSdk.Events.once({eventName: "wme-ready"}).then(async () => {
        LOG.info("WME is now ready, initialising script...");
        LOG.warn(`DEBUG mode is ${DEBUG ? "enabled" : "disabled"}`);
        LOG.info(`AutoZoom is ${autoZoom ? "enabled" : "disabled"}`);
        LOG.info(`Automatically select location based Server/Channel is ${autoSelectServer ? "enabled" : "disabled"}`);


        const userInfo = await wmeSdk.State.getUserInfo();
        userRank = userInfo.rank + 1; // WME ranks are 0-based, but we normalise it here
        userName = userInfo.userName;
        userProfileUrl = normaliseWmeHostname(await wmeSdk.DataModel.Users.getUserProfileLink({userName: userName}));
        userEditableAreas = userInfo.editableAreas;

        //Loading translations
        localisation()
            .then(getStandardEmojiGroups)
            .then(injectCss)
            .then(setupActionLocales)
            .then(setupIssueTypeLocales)
            .then(setupSatImagesLocales)
            .then(loadSettingsTab)
            .then(setupScriptUpdateMonitor)
            .then(showUpdateNotes)
            .then(setupLocationOverlay)
            .then(() => LOG.info("WME ready event completed successfully"))
            .catch((error) => LOG.error(`Error during WME ready event: ${error}`));

        if (wmeStdTo !== null) { // Check if it's a PL open
            autoLockClick(); // TODO: Check that this is working as expected, as edit panel and other elements may not be fully loaded yet.
        }
    }).catch((error) => LOG.error(`Error during WME ready event: ${error}`));

    // The SDK doesn't handle rejections from async event handlers, so log them here
    const logErrors = (handler) => (event) => handler(event).catch((e) => LOG.error(`Error in ${handler.name}: ${e}`));

    /*
        NOTE: This event may get triggered twice in succession, if the user changes selection, without de-selecting
        their current selection.
     */
    wmeSdk.Events.on({
        eventName: "wme-selection-changed",
        eventHandler: logErrors(setupEditPanelActionIcons)
    });

    wmeSdk.Events.on({
        eventName: "wme-after-edit",
        eventHandler: logErrors(wmeEditHandler)
    });

    wmeSdk.Events.on({
        eventName: "wme-after-undo",
        eventHandler: logErrors(wmeUndoHandler)
    });

    wmeSdk.Events.on({
        eventName: "wme-save-finished",
        eventHandler: logErrors(wmeSaveFinishedHandler)
    });

    wmeSdk.Events.on({
        eventName: "wme-issue-tracker-panel-opened", // Gets triggered for URs, and MPs, and MSs. But NOT for PURs!!
        eventHandler: logErrors(setupIssuePanelActionIcons)
    });

    wmeSdk.Events.on({
        eventName: "wme-issue-tracker-panel-closed",
        eventHandler: logErrors(issuePanelClosedHandler)
    });
}

unsafeWindow.SDK_INITIALIZED.then(init); // Need unsafeWindow since we have @grants other than none
