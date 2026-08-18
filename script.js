document.addEventListener('DOMContentLoaded', function() {
    // Track iOS Click
    document.getElementById('download-ios').addEventListener('click', function() {
        gtag('event', 'click_download_button', {
            'platform': 'iOS',
            'destination': 'App Store'
        });
    });

    // Track Android Click
    document.getElementById('download-android').addEventListener('click', function() {
        gtag('event', 'click_download_button', {
            'platform': 'Android',
            'destination': 'Google Play'
        });
    });
});
