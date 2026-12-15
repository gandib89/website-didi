/*
 * Programs page sub-tabs (Completed / Upcoming).
 * A button with data-tab="x" shows the element with id="program-tab-x".
 */
(function () {
    const buttons = document.querySelectorAll('.program-tab-btn');

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = 'program-tab-' + button.dataset.tab;
            document.querySelectorAll('.program-tab-content').forEach(panel => {
                panel.classList.toggle('active', panel.id === targetId);
            });
            buttons.forEach(other => other.classList.toggle('active', other === button));
        });
    });
})();
