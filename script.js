document.addEventListener('DOMContentLoaded', function() {
    // Track iOS Click
    document.getElementById('download-ios').addEventListener('click', function() {
        gtag('event', 'cta_click', {
            'content_type': 'app_download_button',
            'item_id': 'ios_app_store',
            'platform': 'ios'
        });
    });

    // Track Android Click
    document.getElementById('download-android').addEventListener('click', function() {
         gtag('event', 'cta_click', {
            'content_type': 'app_download_button',
            'item_id': 'android_app_store',
            'platform': 'android'
        });
    });
});
