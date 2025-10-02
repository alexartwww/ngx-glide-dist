import { isPlatformBrowser, NgForOf, NgIf, NgTemplateOutlet, } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, EventEmitter, Inject, Input, Output, PLATFORM_ID, ViewChild, } from '@angular/core';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import Glide from '@glidejs/glide';
import { defaultExtraSettings, defaultSettings } from './shared';
import * as i0 from "@angular/core";
// noinspection TypeScriptFieldCanBeMadeReadonly,DuplicatedCode
export class NgxGlideComponent {
    constructor(changeDetectorRef, platformId) {
        this.changeDetectorRef = changeDetectorRef;
        this.platformId = platformId;
        this.showArrows = defaultExtraSettings.showArrows;
        this.showBullets = defaultExtraSettings.showBullets;
        this.arrowLeftLabel = defaultExtraSettings.arrowLeftLabel;
        this.arrowLeftTemplate = null;
        this.arrowRightLabel = defaultExtraSettings.arrowRightLabel;
        this.arrowRightTemplate = null;
        this.listenToEvents = defaultExtraSettings.listenToEvents;
        this.glideBullets = [];
        this.type = defaultSettings.type;
        this.startAt = defaultSettings.startAt;
        this.perView = defaultSettings.perView;
        this.focusAt = defaultSettings.focusAt;
        this.gap = defaultSettings.gap;
        this.autoplay = defaultSettings.autoplay;
        this.hoverpause = defaultSettings.hoverpause;
        this.keyboard = defaultSettings.keyboard;
        this.bound = defaultSettings.bound;
        this.swipeThreshold = defaultSettings.swipeThreshold;
        this.dragThreshold = defaultSettings.dragThreshold;
        this.perTouch = defaultSettings.perTouch;
        this.touchRatio = defaultSettings.touchRatio;
        this.touchAngle = defaultSettings.touchAngle;
        this.animationDuration = defaultSettings.animationDuration;
        this.rewind = defaultSettings.rewind;
        this.rewindDuration = defaultSettings.rewindDuration;
        this.animationTimingFunc = defaultSettings.animationTimingFunc;
        this.direction = defaultSettings.direction;
        this.peek = defaultSettings.peek;
        this.breakpoints = defaultSettings.breakpoints;
        this.classes = defaultSettings.classes;
        this.throttle = defaultSettings.throttle;
        this.mountedBefore = new EventEmitter();
        this.mountedAfter = new EventEmitter();
        this.updated = new EventEmitter();
        this.played = new EventEmitter();
        this.paused = new EventEmitter();
        this.buildedBefore = new EventEmitter();
        this.buildedAfter = new EventEmitter();
        this.ranBefore = new EventEmitter();
        this.ran = new EventEmitter();
        this.ranAfter = new EventEmitter();
        this.ranOffset = new EventEmitter();
        this.runStarted = new EventEmitter();
        this.runEnded = new EventEmitter();
        this.moved = new EventEmitter();
        this.movedAfter = new EventEmitter();
        this.resized = new EventEmitter();
        this.swipeStarted = new EventEmitter();
        this.swipeMoved = new EventEmitter();
        this.swipeEnded = new EventEmitter();
        this.translateJumped = new EventEmitter();
    }
    static getGlideUpdateSettings(changes) {
        const settings = {};
        for (const key in changes) {
            if (!Object.prototype.hasOwnProperty.call(changes, key)) {
                continue;
            }
            if (!Object.prototype.hasOwnProperty.call(defaultSettings, key)) {
                continue;
            }
            const change = changes[key];
            if (change.previousValue !== change.currentValue) {
                settings[key] = change.currentValue;
            }
        }
        return settings;
    }
    ngOnChanges(changes) {
        if (isPlatformBrowser(this.platformId) && changes && this.glide) {
            this.update(NgxGlideComponent.getGlideUpdateSettings(changes));
        }
    }
    ngAfterViewInit() {
        if (isPlatformBrowser(this.platformId) && Glide) {
            this.create();
        }
    }
    ngOnDestroy() {
        this.destroy();
    }
    getStyleDisplay(condition) {
        return condition ? 'block' : 'none';
    }
    getIndex() {
        return this.glide && this.glide.index;
    }
    // noinspection JSUnusedGlobalSymbols
    getSettings() {
        return this.glide && this.glide.settings;
    }
    // noinspection JSUnusedGlobalSymbols
    getType() {
        return this.glide && this.glide.type;
    }
    // noinspection JSUnusedGlobalSymbols
    isDisabled() {
        return this.glide && this.glide.disabled;
    }
    mount(extensions) {
        if (this.glide) {
            this.glide.mount(extensions);
        }
    }
    update(settings) {
        if (this.glide) {
            this.glide.update(settings);
            this.changeDetectorRef.detectChanges();
        }
    }
    destroy() {
        if (this.glide) {
            this.glide.destroy();
        }
    }
    // noinspection JSUnusedGlobalSymbols
    go(pattern) {
        if (this.glide) {
            this.glide.go(pattern);
        }
    }
    pause() {
        if (this.glide) {
            this.glide.pause();
        }
    }
    play(force) {
        if (this.glide) {
            if (typeof force === 'number') {
                this.glide.play(force);
            }
            else {
                this.glide.play();
            }
        }
    }
    // noinspection JSUnusedGlobalSymbols
    disable() {
        if (this.glide) {
            this.glide.disable();
        }
    }
    enable() {
        if (this.glide) {
            this.glide.enable();
        }
    }
    isType(type) {
        return this.glide && this.glide.isType(type);
    }
    recreate(extensions) {
        if (extensions === undefined) {
            extensions = {};
        }
        if (this.glide) {
            this.destroy();
        }
        this.create(extensions);
    }
    create(extensions) {
        if (extensions === undefined) {
            extensions = {};
        }
        this.initGlideBullets();
        this.glide = new Glide(this.glideEl?.nativeElement, this.getGlideInitSettings());
        this.initGlideEvents();
        this.mount(extensions);
        this.changeDetectorRef.detectChanges();
    }
    initGlideBullets() {
        const glideSlidesNativeElement = this.glideSlidesEl?.nativeElement;
        const childrenLength = glideSlidesNativeElement.children.length;
        this.glideBullets = [...new Array(childrenLength).keys()];
        this.changeDetectorRef.detectChanges();
    }
    initGlideEvents() {
        if (!this.glide || !this.listenToEvents) {
            return;
        }
        this.glide.on('mount.before', () => this.mountedBefore.emit());
        this.glide.on('mount.after', () => this.mountedAfter.emit());
        this.glide.on('update', () => this.updated.emit());
        this.glide.on('play', () => this.played.emit());
        this.glide.on('pause', () => this.paused.emit());
        this.glide.on('build.before', () => this.buildedBefore.emit());
        this.glide.on('build.after', () => this.buildedAfter.emit());
        this.glide.on('run.before', (move) => this.ranBefore.emit(move));
        this.glide.on('run', (move) => this.ran.emit(move));
        this.glide.on('run.after', (move) => this.ranAfter.emit(move));
        this.glide.on('run.offset', (move) => this.ranOffset.emit(move));
        this.glide.on('run.start', (move) => this.runStarted.emit(move));
        this.glide.on('run.end', (move) => this.runEnded.emit(move));
        this.glide.on('move', (movement) => this.moved.emit(movement));
        this.glide.on('move.after', (movement) => this.movedAfter.emit(movement));
        this.glide.on('resize', () => this.resized.emit());
        this.glide.on('swipe.start', () => this.swipeStarted.emit());
        this.glide.on('swipe.move', () => this.swipeMoved.emit());
        this.glide.on('swipe.end', () => this.swipeEnded.emit());
        this.glide.on('translate.jump', (movement) => this.translateJumped.emit(movement));
    }
    getGlideInitSettings() {
        return {
            type: this.type,
            startAt: this.startAt,
            perView: this.perView,
            focusAt: this.focusAt,
            gap: this.gap,
            autoplay: this.autoplay,
            hoverpause: this.hoverpause,
            keyboard: this.keyboard,
            bound: this.bound,
            swipeThreshold: this.swipeThreshold,
            dragThreshold: this.dragThreshold,
            perTouch: this.perTouch,
            touchRatio: this.touchRatio,
            touchAngle: this.touchAngle,
            animationDuration: this.animationDuration,
            rewind: this.rewind,
            rewindDuration: this.rewindDuration,
            animationTimingFunc: this.animationTimingFunc,
            direction: this.direction,
            peek: this.peek,
            breakpoints: this.breakpoints,
            classes: this.classes,
            throttle: this.throttle,
        };
    }
}
NgxGlideComponent.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "15.1.1", ngImport: i0, type: NgxGlideComponent, deps: [{ token: i0.ChangeDetectorRef }, { token: PLATFORM_ID }], target: i0.ɵɵFactoryTarget.Component });
NgxGlideComponent.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "15.1.1", type: NgxGlideComponent, isStandalone: true, selector: "ngx-glide", inputs: { showArrows: "showArrows", showBullets: "showBullets", arrowLeftLabel: "arrowLeftLabel", arrowLeftTemplate: "arrowLeftTemplate", arrowRightLabel: "arrowRightLabel", arrowRightTemplate: "arrowRightTemplate", listenToEvents: "listenToEvents", type: "type", startAt: "startAt", perView: "perView", focusAt: "focusAt", gap: "gap", autoplay: "autoplay", hoverpause: "hoverpause", keyboard: "keyboard", bound: "bound", swipeThreshold: "swipeThreshold", dragThreshold: "dragThreshold", perTouch: "perTouch", touchRatio: "touchRatio", touchAngle: "touchAngle", animationDuration: "animationDuration", rewind: "rewind", rewindDuration: "rewindDuration", animationTimingFunc: "animationTimingFunc", direction: "direction", peek: "peek", breakpoints: "breakpoints", classes: "classes", throttle: "throttle" }, outputs: { mountedBefore: "mountedBefore", mountedAfter: "mountedAfter", updated: "updated", played: "played", paused: "paused", buildedBefore: "buildedBefore", buildedAfter: "buildedAfter", ranBefore: "ranBefore", ran: "ran", ranAfter: "ranAfter", ranOffset: "ranOffset", runStarted: "runStarted", runEnded: "runEnded", moved: "moved", movedAfter: "movedAfter", resized: "resized", swipeStarted: "swipeStarted", swipeMoved: "swipeMoved", swipeEnded: "swipeEnded", translateJumped: "translateJumped" }, viewQueries: [{ propertyName: "glideEl", first: true, predicate: ["glideEl"], descendants: true }, { propertyName: "glideSlidesEl", first: true, predicate: ["glideSlidesEl"], descendants: true }], usesOnChanges: true, ngImport: i0, template: "<div #glideEl class=\"glide\">\n  <div class=\"glide__track\" data-glide-el=\"track\">\n    <div #glideSlidesEl class=\"glide__slides\">\n      <ng-content></ng-content>\n    </div>\n  </div>\n  <div\n    class=\"glide__arrows\"\n    data-glide-el=\"controls\"\n    [style.display]=\"showArrows ? 'block' : 'none'\"\n  >\n    <button\n      class=\"glide__arrow glide__arrow--left\"\n      data-glide-dir=\"<\"\n      [style.display]=\"getStyleDisplay(!arrowLeftTemplate)\"\n    >\n      {{ arrowLeftLabel }}\n    </button>\n    <button\n      class=\"glide__arrow glide__arrow--right\"\n      data-glide-dir=\">\"\n      [style.display]=\"getStyleDisplay(!arrowRightTemplate)\"\n    >\n      {{ arrowRightLabel }}\n    </button>\n    <div\n      data-glide-dir=\"<\"\n      [style.display]=\"getStyleDisplay(!!arrowLeftTemplate)\"\n    >\n      <ng-container *ngTemplateOutlet=\"arrowLeftTemplate\"></ng-container>\n    </div>\n    <div\n      data-glide-dir=\">\"\n      [style.display]=\"getStyleDisplay(!!arrowRightTemplate)\"\n    >\n      <ng-container *ngTemplateOutlet=\"arrowRightTemplate\"></ng-container>\n    </div>\n  </div>\n  <div\n    class=\"glide__bullets\"\n    data-glide-el=\"controls[nav]\"\n    [style.display]=\"showBullets ? 'block' : 'none'\"\n  >\n    <ng-container *ngIf=\"glideBullets\">\n      <button\n        *ngFor=\"let glideBullet of glideBullets\"\n        class=\"glide__bullet\"\n        [attr.data-glide-dir]=\"'=' + glideBullet\"\n      ></button>\n    </ng-container>\n  </div>\n</div>\n", dependencies: [{ kind: "directive", type: NgIf, selector: "[ngIf]", inputs: ["ngIf", "ngIfThen", "ngIfElse"] }, { kind: "directive", type: NgForOf, selector: "[ngFor][ngForOf]", inputs: ["ngForOf", "ngForTrackBy", "ngForTemplate"] }, { kind: "directive", type: NgTemplateOutlet, selector: "[ngTemplateOutlet]", inputs: ["ngTemplateOutletContext", "ngTemplateOutlet", "ngTemplateOutletInjector"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "15.1.1", ngImport: i0, type: NgxGlideComponent, decorators: [{
            type: Component,
            args: [{ standalone: true, imports: [NgIf, NgForOf, NgTemplateOutlet], selector: 'ngx-glide', changeDetection: ChangeDetectionStrategy.OnPush, template: "<div #glideEl class=\"glide\">\n  <div class=\"glide__track\" data-glide-el=\"track\">\n    <div #glideSlidesEl class=\"glide__slides\">\n      <ng-content></ng-content>\n    </div>\n  </div>\n  <div\n    class=\"glide__arrows\"\n    data-glide-el=\"controls\"\n    [style.display]=\"showArrows ? 'block' : 'none'\"\n  >\n    <button\n      class=\"glide__arrow glide__arrow--left\"\n      data-glide-dir=\"<\"\n      [style.display]=\"getStyleDisplay(!arrowLeftTemplate)\"\n    >\n      {{ arrowLeftLabel }}\n    </button>\n    <button\n      class=\"glide__arrow glide__arrow--right\"\n      data-glide-dir=\">\"\n      [style.display]=\"getStyleDisplay(!arrowRightTemplate)\"\n    >\n      {{ arrowRightLabel }}\n    </button>\n    <div\n      data-glide-dir=\"<\"\n      [style.display]=\"getStyleDisplay(!!arrowLeftTemplate)\"\n    >\n      <ng-container *ngTemplateOutlet=\"arrowLeftTemplate\"></ng-container>\n    </div>\n    <div\n      data-glide-dir=\">\"\n      [style.display]=\"getStyleDisplay(!!arrowRightTemplate)\"\n    >\n      <ng-container *ngTemplateOutlet=\"arrowRightTemplate\"></ng-container>\n    </div>\n  </div>\n  <div\n    class=\"glide__bullets\"\n    data-glide-el=\"controls[nav]\"\n    [style.display]=\"showBullets ? 'block' : 'none'\"\n  >\n    <ng-container *ngIf=\"glideBullets\">\n      <button\n        *ngFor=\"let glideBullet of glideBullets\"\n        class=\"glide__bullet\"\n        [attr.data-glide-dir]=\"'=' + glideBullet\"\n      ></button>\n    </ng-container>\n  </div>\n</div>\n" }]
        }], ctorParameters: function () { return [{ type: i0.ChangeDetectorRef }, { type: undefined, decorators: [{
                    type: Inject,
                    args: [PLATFORM_ID]
                }] }]; }, propDecorators: { showArrows: [{
                type: Input
            }], showBullets: [{
                type: Input
            }], arrowLeftLabel: [{
                type: Input
            }], arrowLeftTemplate: [{
                type: Input
            }], arrowRightLabel: [{
                type: Input
            }], arrowRightTemplate: [{
                type: Input
            }], listenToEvents: [{
                type: Input
            }], type: [{
                type: Input
            }], startAt: [{
                type: Input
            }], perView: [{
                type: Input
            }], focusAt: [{
                type: Input
            }], gap: [{
                type: Input
            }], autoplay: [{
                type: Input
            }], hoverpause: [{
                type: Input
            }], keyboard: [{
                type: Input
            }], bound: [{
                type: Input
            }], swipeThreshold: [{
                type: Input
            }], dragThreshold: [{
                type: Input
            }], perTouch: [{
                type: Input
            }], touchRatio: [{
                type: Input
            }], touchAngle: [{
                type: Input
            }], animationDuration: [{
                type: Input
            }], rewind: [{
                type: Input
            }], rewindDuration: [{
                type: Input
            }], animationTimingFunc: [{
                type: Input
            }], direction: [{
                type: Input
            }], peek: [{
                type: Input
            }], breakpoints: [{
                type: Input
            }], classes: [{
                type: Input
            }], throttle: [{
                type: Input
            }], mountedBefore: [{
                type: Output
            }], mountedAfter: [{
                type: Output
            }], updated: [{
                type: Output
            }], played: [{
                type: Output
            }], paused: [{
                type: Output
            }], buildedBefore: [{
                type: Output
            }], buildedAfter: [{
                type: Output
            }], ranBefore: [{
                type: Output
            }], ran: [{
                type: Output
            }], ranAfter: [{
                type: Output
            }], ranOffset: [{
                type: Output
            }], runStarted: [{
                type: Output
            }], runEnded: [{
                type: Output
            }], moved: [{
                type: Output
            }], movedAfter: [{
                type: Output
            }], resized: [{
                type: Output
            }], swipeStarted: [{
                type: Output
            }], swipeMoved: [{
                type: Output
            }], swipeEnded: [{
                type: Output
            }], translateJumped: [{
                type: Output
            }], glideEl: [{
                type: ViewChild,
                args: ['glideEl', { static: false }]
            }], glideSlidesEl: [{
                type: ViewChild,
                args: ['glideSlidesEl', { static: false }]
            }] } });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibmd4LWdsaWRlLmNvbXBvbmVudC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL3BhY2thZ2VzL25neC1nbGlkZS9zcmMvbGliL25neC1nbGlkZS5jb21wb25lbnQudHMiLCIuLi8uLi8uLi8uLi8uLi9wYWNrYWdlcy9uZ3gtZ2xpZGUvc3JjL2xpYi9uZ3gtZ2xpZGUuY29tcG9uZW50Lmh0bWwiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsT0FBTyxFQUNMLGlCQUFpQixFQUNqQixPQUFPLEVBQ1AsSUFBSSxFQUNKLGdCQUFnQixHQUNqQixNQUFNLGlCQUFpQixDQUFDO0FBQ3pCLE9BQU8sRUFFTCx1QkFBdUIsRUFDdkIsaUJBQWlCLEVBQ2pCLFNBQVMsRUFDVCxVQUFVLEVBQ1YsWUFBWSxFQUNaLE1BQU0sRUFDTixLQUFLLEVBR0wsTUFBTSxFQUNOLFdBQVcsRUFJWCxTQUFTLEdBQ1YsTUFBTSxlQUFlLENBQUM7QUFFdkIsNkRBQTZEO0FBQzdELGFBQWE7QUFDYixPQUFPLEtBQUssTUFBTSxnQkFBZ0IsQ0FBQztBQUVuQyxPQUFPLEVBQUUsb0JBQW9CLEVBQUUsZUFBZSxFQUFZLE1BQU0sVUFBVSxDQUFDOztBQUUzRSwrREFBK0Q7QUFRL0QsTUFBTSxPQUFPLGlCQUFpQjtJQThENUIsWUFDVSxpQkFBb0MsRUFDZixVQUFrQjtRQUR2QyxzQkFBaUIsR0FBakIsaUJBQWlCLENBQW1CO1FBQ2YsZUFBVSxHQUFWLFVBQVUsQ0FBUTtRQUUvQyxJQUFJLENBQUMsVUFBVSxHQUFHLG9CQUFvQixDQUFDLFVBQVUsQ0FBQztRQUNsRCxJQUFJLENBQUMsV0FBVyxHQUFHLG9CQUFvQixDQUFDLFdBQVcsQ0FBQztRQUNwRCxJQUFJLENBQUMsY0FBYyxHQUFHLG9CQUFvQixDQUFDLGNBQWMsQ0FBQztRQUMxRCxJQUFJLENBQUMsaUJBQWlCLEdBQUcsSUFBSSxDQUFDO1FBQzlCLElBQUksQ0FBQyxlQUFlLEdBQUcsb0JBQW9CLENBQUMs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Q0FBQyxFQUFFLENBQUMsS0FBSyxFQUFFLENBQUMsSUFBNkIsRUFBRSxFQUFFLENBQ3JELElBQUksQ0FBQyxHQUFHLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUNwQixDQUFDO1FBQ0YsSUFBSSxDQUFDLEtBQUssQ0FBQyxFQUFFLENBQUMsV0FBVyxFQUFFLENBQUMsSUFBNkIsRUFBRSxFQUFFLENBQzNELElBQUksQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUN6QixDQUFDO1FBQ0YsSUFBSSxDQUFDLEtBQUssQ0FBQyxFQUFFLENBQUMsWUFBWSxFQUFFLENBQUMsSUFBNkIsRUFBRSxFQUFFLENBQzVELElBQUksQ0FBQyxTQUFTLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUMxQixDQUFDO1FBQ0YsSUFBSSxDQUFDLEtBQUssQ0FBQyxFQUFFLENBQUMsV0FBVyxFQUFFLENBQUMsSUFBNkIsRUFBRSxFQUFFLENBQzNELElBQUksQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUMzQixDQUFDO1FBQ0YsSUFBSSxDQUFDLEtBQUssQ0FBQyxFQUFFLENBQUMsU0FBUyxFQUFFLENBQUMsSUFBNkIsRUFBRSxFQUFFLENBQ3pELElBQUksQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUN6QixDQUFDO1FBQ0YsSUFBSSxDQUFDLEtBQUssQ0FBQyxFQUFFLENBQUMsTUFBTSxFQUFFLENBQUMsUUFBaUMsRUFBRSxFQUFFLENBQzFELElBQUksQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxDQUMxQixDQUFDO1FBQ0YsSUFBSSxDQUFDLEtBQUssQ0FBQyxFQUFFLENBQUMsWUFBWSxFQUFFLENBQUMsUUFBaUMsRUFBRSxFQUFFLENBQ2hFLElBQUksQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxDQUMvQixDQUFDO1FBQ0YsSUFBSSxDQUFDLEtBQUssQ0FBQyxFQUFFLENBQUMsUUFBUSxFQUFFLEdBQUcsRUFBRSxDQUFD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O3NCQURwQixTQUFTO3VCQUFDLGVBQWUsRUFBRSxFQUFFLE1BQU0sRUFBRSxLQUFLLEVBQUUiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQge1xuICBpc1BsYXRmb3JtQnJvd3NlcixcbiAgTmdGb3JPZixcbiAgTmdJZixcbiAgTmdUZW1wbGF0ZU91dGxldCxcbn0gZnJvbSAnQGFuZ3VsYXIvY29tbW9uJztcbmltcG9ydCB7XG4gIEFmdGVyVmlld0luaXQsXG4gIENoYW5nZURldGVjdGlvblN0cmF0ZWd5LFxuICBDaGFuZ2VEZXRlY3RvclJlZixcbiAgQ29tcG9uZW50LFxuICBFbGVtZW50UmVmLFxuICBFdmVudEVtaXR0ZXIsXG4gIEluamVjdCxcbiAgSW5wdXQsXG4gIE9uQ2hhbmdlcyxcbiAgT25EZXN0cm95LFxuICBPdXRwdXQsXG4gIFBMQVRGT1JNX0lELFxuICBTaW1wbGVDaGFuZ2UsXG4gIFNpbXBsZUNoYW5nZXMsXG4gIFRlbXBsYXRlUmVmLFxuICBWaWV3Q2hpbGQsXG59IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuXG4vLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L2Jhbi10cy1jb21tZW50XG4vLyBAdHMtaWdub3JlXG5pbXBvcnQgR2xpZGUgZnJvbSAnQGdsaWRlanMvZ2xpZGUnO1xuXG5pbXBvcnQgeyBkZWZhdWx0RXh0cmFTZXR0aW5ncywgZGVmYXVsdFNldHRpbmdzLCBTZXR0aW5ncyB9IGZyb20gJy4vc2hhcmVkJztcblxuLy8gbm9pbnNwZWN0aW9uIFR5cGVTY3JpcHRGaWVsZENhbkJlTWFkZVJlYWRvbmx5LER1cGxpY2F0ZWRDb2RlXG5AQ29tcG9uZW50KHtcbiAgc3RhbmRhbG9uZTogdHJ1ZSxcbiAgaW1wb3J0czogW05nSWYsIE5nRm9yT2YsIE5nVGVtcGxhdGVPdXRsZXRdLFxuICBzZWxlY3RvcjogJ25neC1nbGlkZScsXG4gIHRlbXBsYXRlVXJsOiAnLi9uZ3gtZ2xpZGUuY29tcG9uZW50Lmh0bWwnLFxuICBjaGFuZ2VEZXRlY3Rpb246IENoYW5nZURldGVjdGlvblN0cmF0ZWd5Lk9uUHVzaCxcbn0pXG5leHBvcnQgY2xhc3MgTmd4R2xpZGVDb21wb25lbnQgaW1wbGVtZW50cyBPbkNoYW5nZXMsIEFmdGVyVmlld0luaXQsIE9uRGVzdHJveSB7XG4gIEBJbnB1dCgpIHNob3dBcnJvd3M6IGJvb2xlYW47XG4gIEBJbnB1dCgpIHNob3dCdWxsZXRzOiBib29sZWFuO1xuICBASW5wdXQoKSBhcnJvd0xlZnRMYWJlbDogc3RyaW5nO1xuICBASW5wdXQoKSBhcnJvd0xlZnRUZW1wbGF0ZTogVGVtcGxhdGVSZWY8dW5rbm93bj4gfCBudWxsO1xuICBASW5wdXQoKSBhcnJvd1JpZ2h0TGFiZWw6IHN0cmluZztcbiAgQElucHV0KCkgYXJyb3dSaWdodFRlbXBsYXRlOiBUZW1wbGF0ZVJlZjx1bmtub3duPiB8IG51bGw7XG4gIEBJbnB1dCgpIGxpc3RlblRvRXZlbnRzOiBib29sZWFuO1xuXG4gIGdsaWRlQnVsbGV0czogbnVtYmVyW107XG5cbiAgQElucHV0KCkgdHlwZTogc3RyaW5nO1xuICBASW5wdXQoKSBzdGFydEF0OiBudW1iZXI7XG4gIEBJbnB1dCgpIHBlclZpZXc6IG51bWJlcjtcbiAgQElucHV0KCkgZm9jdXNBdDogbnVtYmVyIHwgc3RyaW5nO1xuICBASW5wdXQoKSBnYXA6IG51bWJlcjtcbiAgQElucHV0KCkgYXV0b3BsYXk6IG51bWJlciB8IGJvb2xlYW47XG4gIEBJbnB1dCgpIGhvdmVycGF1c2U6IGJvb2xlYW47XG4gIEBJbnB1dCgpIGtleWJvYXJkOiBib29sZWFuO1xuICBASW5wdXQoKSBib3VuZDogYm9vbGVhbjtcbiAgQElucHV0KCkgc3dpcGVUaHJlc2hvbGQ6IG51bWJlciB8IGJvb2xlYW47XG4gIEBJbnB1dCgpIGRyYWdUaHJlc2hvbGQ6IG51bWJlciB8IGJvb2xlYW47XG4gIEBJbnB1dCgpIHBlclRvdWNoOiBudW1iZXIgfCBib29sZWFuO1xuICBASW5wdXQoKSB0b3VjaFJhdGlvOiBudW1iZXI7XG4gIEBJbnB1dCgpIHRvdWNoQW5nbGU6IG51bWJlcjtcbiAgQElucHV0KCkgYW5pbWF0aW9uRHVyYXRpb246IG51bWJlcjtcbiAgQElucHV0KCkgcmV3aW5kOiBib29sZWFuO1xuICBASW5wdXQoKSByZXdpbmREdXJhdGlvbjogbnVtYmVyO1xuICBASW5wdXQoKSBhbmltYXRpb25UaW1pbmdGdW5jOiBzdHJpbmc7XG4gIEBJbnB1dCgpIGRpcmVjdGlvbjogc3RyaW5nO1xuICBASW5wdXQoKSBwZWVrOiBudW1iZXIgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPjtcbiAgQElucHV0KCkgYnJlYWtwb2ludHM6IFJlY29yZDxzdHJpbmcsIHVua25vd24+O1xuICBASW5wdXQoKSBjbGFzc2VzOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPjtcbiAgQElucHV0KCkgdGhyb3R0bGU6IG51bWJlcjtcblxuICBAT3V0cHV0KCkgcHJpdmF0ZSBtb3VudGVkQmVmb3JlOiBFdmVudEVtaXR0ZXI8dm9pZD47XG4gIEBPdXRwdXQoKSBwcml2YXRlIG1vdW50ZWRBZnRlcjogRXZlbnRFbWl0dGVyPHZvaWQ+O1xuICBAT3V0cHV0KCkgcHJpdmF0ZSB1cGRhdGVkOiBFdmVudEVtaXR0ZXI8dm9pZD47XG4gIEBPdXRwdXQoKSBwcml2YXRlIHBsYXllZDogRXZlbnRFbWl0dGVyPHZvaWQ+O1xuICBAT3V0cHV0KCkgcHJpdmF0ZSBwYXVzZWQ6IEV2ZW50RW1pdHRlcjx2b2lkPjtcbiAgQE91dHB1dCgpIHByaXZhdGUgYnVpbGRlZEJlZm9yZTogRXZlbnRFbWl0dGVyPHZvaWQ+O1xuICBAT3V0cHV0KCkgcHJpdmF0ZSBidWlsZGVkQWZ0ZXI6IEV2ZW50RW1pdHRlcjx2b2lkPjtcbiAgQE91dHB1dCgpIHByaXZhdGUgcmFuQmVmb3JlOiBFdmVudEVtaXR0ZXI8UmVjb3JkPHN0cmluZywgdW5rbm93bj4+O1xuICBAT3V0cHV0KCkgcHJpdmF0ZSByYW46IEV2ZW50RW1pdHRlcjxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPj47XG4gIEBPdXRwdXQoKSBwcml2YXRlIHJhbkFmdGVyOiBFdmVudEVtaXR0ZXI8UmVjb3JkPHN0cmluZywgdW5rbm93bj4+O1xuICBAT3V0cHV0KCkgcHJpdmF0ZSByYW5PZmZzZXQ6IEV2ZW50RW1pdHRlcjxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPj47XG4gIEBPdXRwdXQoKSBwcml2YXRlIHJ1blN0YXJ0ZWQ6IEV2ZW50RW1pdHRlcjxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPj47XG4gIEBPdXRwdXQoKSBwcml2YXRlIHJ1bkVuZGVkOiBFdmVudEVtaXR0ZXI8UmVjb3JkPHN0cmluZywgdW5rbm93bj4+O1xuICBAT3V0cHV0KCkgcHJpdmF0ZSBtb3ZlZDogRXZlbnRFbWl0dGVyPFJlY29yZDxzdHJpbmcsIHVua25vd24+PjtcbiAgQE91dHB1dCgpIHByaXZhdGUgbW92ZWRBZnRlcjogRXZlbnRFbWl0dGVyPFJlY29yZDxzdHJpbmcsIHVua25vd24+PjtcbiAgQE91dHB1dCgpIHByaXZhdGUgcmVzaXplZDogRXZlbnRFbWl0dGVyPHZvaWQ+O1xuICBAT3V0cHV0KCkgcHJpdmF0ZSBzd2lwZVN0YXJ0ZWQ6IEV2ZW50RW1pdHRlcjx2b2lkPjtcbiAgQE91dHB1dCgpIHByaXZhdGUgc3dpcGVNb3ZlZDogRXZlbnRFbWl0dGVyPHZvaWQ+O1xuICBAT3V0cHV0KCkgcHJpdmF0ZSBzd2lwZUVuZGVkOiBFdmVudEVtaXR0ZXI8dm9pZD47XG4gIEBPdXRwdXQoKSBwcml2YXRlIHRyYW5zbGF0ZUp1bXBlZDogRXZlbnRFbWl0dGVyPFJlY29yZDxzdHJpbmcsIHVua25vd24+PjtcblxuICBAVmlld0NoaWxkKCdnbGlkZUVsJywgeyBzdGF0aWM6IGZhbHNlIH0pIHByaXZhdGUgZ2xpZGVFbD86IEVsZW1lbnRSZWY7XG4gIEBWaWV3Q2hpbGQoJ2dsaWRlU2xpZGVzRWwnLCB7IHN0YXRpYzogZmFsc2UgfSlcbiAgcHJpdmF0ZSBnbGlkZVNsaWRlc0VsPzogRWxlbWVudFJlZjtcblxuICBwcml2YXRlIGdsaWRlOiBHbGlkZTtcblxuICBjb25zdHJ1Y3RvcihcbiAgICBwcml2YXRlIGNoYW5nZURldGVjdG9yUmVmOiBDaGFuZ2VEZXRlY3RvclJlZixcbiAgICBASW5qZWN0KFBMQVRGT1JNX0lEKSBwcml2YXRlIHBsYXRmb3JtSWQ6IHN0cmluZ1xuICApIHtcbiAgICB0aGlzLnNob3dBcnJvd3MgPSBkZWZhdWx0RXh0cmFTZXR0aW5ncy5zaG93QXJyb3dzO1xuICAgIHRoaXMuc2hvd0J1bGxldHMgPSBkZWZhdWx0RXh0cmFTZXR0aW5ncy5zaG93QnVsbGV0cztcbiAgICB0aGlzLmFycm93TGVmdExhYmVsID0gZGVmYXVsdEV4dHJhU2V0dGluZ3MuYXJyb3dMZWZ0TGFiZWw7XG4gICAgdGhpcy5hcnJvd0xlZnRUZW1wbGF0ZSA9IG51bGw7XG4gICAgdGhpcy5hcnJvd1JpZ2h0TGFiZWwgPSBkZWZhdWx0RXh0cmFTZXR0aW5ncy5hcnJvd1JpZ2h0TGFiZWw7XG4gICAgdGhpcy5hcnJvd1JpZ2h0VGVtcGxhdGUgPSBudWxsO1xuICAgIHRoaXMubGlzdGVuVG9FdmVudHMgPSBkZWZhdWx0RXh0cmFTZXR0aW5ncy5saXN0ZW5Ub0V2ZW50cztcblxuICAgIHRoaXMuZ2xpZGVCdWxsZXRzID0gW107XG5cbiAgICB0aGlzLnR5cGUgPSBkZWZhdWx0U2V0dGluZ3MudHlwZTtcbiAgICB0aGlzLnN0YXJ0QXQgPSBkZWZhdWx0U2V0dGluZ3Muc3RhcnRBdDtcbiAgICB0aGlzLnBlclZpZXcgPSBkZWZhdWx0U2V0dGluZ3MucGVyVmlldztcbiAgICB0aGlzLmZvY3VzQXQgPSBkZWZhdWx0U2V0dGluZ3MuZm9jdXNBdDtcbiAgICB0aGlzLmdhcCA9IGRlZmF1bHRTZXR0aW5ncy5nYXA7XG4gICAgdGhpcy5hdXRvcGxheSA9IGRlZmF1bHRTZXR0aW5ncy5hdXRvcGxheTtcbiAgICB0aGlzLmhvdmVycGF1c2UgPSBkZWZhdWx0U2V0dGluZ3MuaG92ZXJwYXVzZTtcbiAgICB0aGlzLmtleWJvYXJkID0gZGVmYXVsdFNldHRpbmdzLmtleWJvYXJkO1xuICAgIHRoaXMuYm91bmQgPSBkZWZhdWx0U2V0dGluZ3MuYm91bmQ7XG4gICAgdGhpcy5zd2lwZVRocmVzaG9sZCA9IGRlZmF1bHRTZXR0aW5ncy5zd2lwZVRocmVzaG9sZDtcbiAgICB0aGlzLmRyYWdUaHJlc2hvbGQgPSBkZWZhdWx0U2V0dGluZ3MuZHJhZ1RocmVzaG9sZDtcbiAgICB0aGlzLnBlclRvdWNoID0gZGVmYXVsdFNldHRpbmdzLnBlclRvdWNoO1xuICAgIHRoaXMudG91Y2hSYXRpbyA9IGRlZmF1bHRTZXR0aW5ncy50b3VjaFJhdGlvO1xuICAgIHRoaXMudG91Y2hBbmdsZSA9IGRlZmF1bHRTZXR0aW5ncy50b3VjaEFuZ2xlO1xuICAgIHRoaXMuYW5pbWF0aW9uRHVyYXRpb24gPSBkZWZhdWx0U2V0dGluZ3MuYW5pbWF0aW9uRHVyYXRpb247XG4gICAgdGhpcy5yZXdpbmQgPSBkZWZhdWx0U2V0dGluZ3MucmV3aW5kO1xuICAgIHRoaXMucmV3aW5kRHVyYXRpb24gPSBkZWZhdWx0U2V0dGluZ3MucmV3aW5kRHVyYXRpb247XG4gICAgdGhpcy5hbmltYXRpb25UaW1pbmdGdW5jID0gZGVmYXVsdFNldHRpbmdzLmFuaW1hdGlvblRpbWluZ0Z1bmM7XG4gICAgdGhpcy5kaXJlY3Rpb24gPSBkZWZhdWx0U2V0dGluZ3MuZGlyZWN0aW9uO1xuICAgIHRoaXMucGVlayA9IGRlZmF1bHRTZXR0aW5ncy5wZWVrO1xuICAgIHRoaXMuYnJlYWtwb2ludHMgPSBkZWZhdWx0U2V0dGluZ3MuYnJlYWtwb2ludHM7XG4gICAgdGhpcy5jbGFzc2VzID0gZGVmYXVsdFNldHRpbmdzLmNsYXNzZXM7XG4gICAgdGhpcy50aHJvdHRsZSA9IGRlZmF1bHRTZXR0aW5ncy50aHJvdHRsZTtcblxuICAgIHRoaXMubW91bnRlZEJlZm9yZSA9IG5ldyBFdmVudEVtaXR0ZXI8dm9pZD4oKTtcbiAgICB0aGlzLm1vdW50ZWRBZnRlciA9IG5ldyBFdmVudEVtaXR0ZXI8dm9pZD4oKTtcbiAgICB0aGlzLnVwZGF0ZWQgPSBuZXcgRXZlbnRFbWl0dGVyPHZvaWQ+KCk7XG4gICAgdGhpcy5wbGF5ZWQgPSBuZXcgRXZlbnRFbWl0dGVyPHZvaWQ+KCk7XG4gICAgdGhpcy5wYXVzZWQgPSBuZXcgRXZlbnRFbWl0dGVyPHZvaWQ+KCk7XG4gICAgdGhpcy5idWlsZGVkQmVmb3JlID0gbmV3IEV2ZW50RW1pdHRlcjx2b2lkPigpO1xuICAgIHRoaXMuYnVpbGRlZEFmdGVyID0gbmV3IEV2ZW50RW1pdHRlcjx2b2lkPigpO1xuICAgIHRoaXMucmFuQmVmb3JlID0gbmV3IEV2ZW50RW1pdHRlcjxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPj4oKTtcbiAgICB0aGlzLnJhbiA9IG5ldyBFdmVudEVtaXR0ZXI8UmVjb3JkPHN0cmluZywgdW5rbm93bj4+KCk7XG4gICAgdGhpcy5yYW5BZnRlciA9IG5ldyBFdmVudEVtaXR0ZXI8UmVjb3JkPHN0cmluZywgdW5rbm93bj4+KCk7XG4gICAgdGhpcy5yYW5PZmZzZXQgPSBuZXcgRXZlbnRFbWl0dGVyPFJlY29yZDxzdHJpbmcsIHVua25vd24+PigpO1xuICAgIHRoaXMucnVuU3RhcnRlZCA9IG5ldyBFdmVudEVtaXR0ZXI8UmVjb3JkPHN0cmluZywgdW5rbm93bj4+KCk7XG4gICAgdGhpcy5ydW5FbmRlZCA9IG5ldyBFdmVudEVtaXR0ZXI8UmVjb3JkPHN0cmluZywgdW5rbm93bj4+KCk7XG4gICAgdGhpcy5tb3ZlZCA9IG5ldyBFdmVudEVtaXR0ZXI8UmVjb3JkPHN0cmluZywgdW5rbm93bj4+KCk7XG4gICAgdGhpcy5tb3ZlZEFmdGVyID0gbmV3IEV2ZW50RW1pdHRlcjxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPj4oKTtcbiAgICB0aGlzLnJlc2l6ZWQgPSBuZXcgRXZlbnRFbWl0dGVyPHZvaWQ+KCk7XG4gICAgdGhpcy5zd2lwZVN0YXJ0ZWQgPSBuZXcgRXZlbnRFbWl0dGVyPHZvaWQ+KCk7XG4gICAgdGhpcy5zd2lwZU1vdmVkID0gbmV3IEV2ZW50RW1pdHRlcjx2b2lkPigpO1xuICAgIHRoaXMuc3dpcGVFbmRlZCA9IG5ldyBFdmVudEVtaXR0ZXI8dm9pZD4oKTtcbiAgICB0aGlzLnRyYW5zbGF0ZUp1bXBlZCA9IG5ldyBFdmVudEVtaXR0ZXI8UmVjb3JkPHN0cmluZywgdW5rbm93bj4+KCk7XG4gIH1cblxuICBwcml2YXRlIHN0YXRpYyBnZXRHbGlkZVVwZGF0ZVNldHRpbmdzKFxuICAgIGNoYW5nZXM6IFNpbXBsZUNoYW5nZXNcbiAgKTogUmVjb3JkPHN0cmluZywgdW5rbm93bj4ge1xuICAgIGNvbnN0IHNldHRpbmdzOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiA9IHt9O1xuXG4gICAgZm9yIChjb25zdCBrZXkgaW4gY2hhbmdlcykge1xuICAgICAgaWYgKCFPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwoY2hhbmdlcywga2V5KSkge1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGlmICghT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKGRlZmF1bHRTZXR0aW5ncywga2V5KSkge1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGNoYW5nZSA9IGNoYW5nZXNba2V5XSBhcyBTaW1wbGVDaGFuZ2U7XG4gICAgICBpZiAoY2hhbmdlLnByZXZpb3VzVmFsdWUgIT09IGNoYW5nZS5jdXJyZW50VmFsdWUpIHtcbiAgICAgICAgc2V0dGluZ3Nba2V5XSA9IGNoYW5nZS5jdXJyZW50VmFsdWU7XG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIHNldHRpbmdzO1xuICB9XG5cbiAgbmdPbkNoYW5nZXMoY2hhbmdlczogU2ltcGxlQ2hhbmdlcyk6IHZvaWQge1xuICAgIGlmIChpc1BsYXRmb3JtQnJvd3Nlcih0aGlzLnBsYXRmb3JtSWQpICYmIGNoYW5nZXMgJiYgdGhpcy5nbGlkZSkge1xuICAgICAgdGhpcy51cGRhdGUoTmd4R2xpZGVDb21wb25lbnQuZ2V0R2xpZGVVcGRhdGVTZXR0aW5ncyhjaGFuZ2VzKSk7XG4gICAgfVxuICB9XG5cbiAgbmdBZnRlclZpZXdJbml0KCk6IHZvaWQge1xuICAgIGlmIChpc1BsYXRmb3JtQnJvd3Nlcih0aGlzLnBsYXRmb3JtSWQpICYmIEdsaWRlKSB7XG4gICAgICB0aGlzLmNyZWF0ZSgpO1xuICAgIH1cbiAgfVxuXG4gIG5nT25EZXN0cm95KCk6IHZvaWQge1xuICAgIHRoaXMuZGVzdHJveSgpO1xuICB9XG5cbiAgZ2V0U3R5bGVEaXNwbGF5KGNvbmRpdGlvbjogYm9vbGVhbik6IHN0cmluZyB7XG4gICAgcmV0dXJuIGNvbmRpdGlvbiA/ICdibG9jaycgOiAnbm9uZSc7XG4gIH1cblxuICBnZXRJbmRleCgpOiBudW1iZXIge1xuICAgIHJldHVybiB0aGlzLmdsaWRlICYmIHRoaXMuZ2xpZGUuaW5kZXg7XG4gIH1cblxuICAvLyBub2luc3BlY3Rpb24gSlNVbnVzZWRHbG9iYWxTeW1ib2xzXG4gIGdldFNldHRpbmdzKCk6IFNldHRpbmdzIHtcbiAgICByZXR1cm4gdGhpcy5nbGlkZSAmJiB0aGlzLmdsaWRlLnNldHRpbmdzO1xuICB9XG5cbiAgLy8gbm9pbnNwZWN0aW9uIEpTVW51c2VkR2xvYmFsU3ltYm9sc1xuICBnZXRUeXBlKCk6IHN0cmluZyB7XG4gICAgcmV0dXJuIHRoaXMuZ2xpZGUgJiYgdGhpcy5nbGlkZS50eXBlO1xuICB9XG5cbiAgLy8gbm9pbnNwZWN0aW9uIEpTVW51c2VkR2xvYmFsU3ltYm9sc1xuICBpc0Rpc2FibGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmdsaWRlICYmIHRoaXMuZ2xpZGUuZGlzYWJsZWQ7XG4gIH1cblxuICBtb3VudChleHRlbnNpb25zOiBvYmplY3QpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5nbGlkZSkge1xuICAgICAgdGhpcy5nbGlkZS5tb3VudChleHRlbnNpb25zKTtcbiAgICB9XG4gIH1cblxuICB1cGRhdGUoc2V0dGluZ3M6IFJlY29yZDxzdHJpbmcsIHVua25vd24+KTogdm9pZCB7XG4gICAgaWYgKHRoaXMuZ2xpZGUpIHtcbiAgICAgIHRoaXMuZ2xpZGUudXBkYXRlKHNldHRpbmdzKTtcbiAgICAgIHRoaXMuY2hhbmdlRGV0ZWN0b3JSZWYuZGV0ZWN0Q2hhbmdlcygpO1xuICAgIH1cbiAgfVxuXG4gIGRlc3Ryb3koKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuZ2xpZGUpIHtcbiAgICAgIHRoaXMuZ2xpZGUuZGVzdHJveSgpO1xuICAgIH1cbiAgfVxuXG4gIC8vIG5vaW5zcGVjdGlvbiBKU1VudXNlZEdsb2JhbFN5bWJvbHNcbiAgZ28ocGF0dGVybjogc3RyaW5nKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuZ2xpZGUpIHtcbiAgICAgIHRoaXMuZ2xpZGUuZ28ocGF0dGVybik7XG4gICAgfVxuICB9XG5cbiAgcGF1c2UoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuZ2xpZGUpIHtcbiAgICAgIHRoaXMuZ2xpZGUucGF1c2UoKTtcbiAgICB9XG4gIH1cblxuICBwbGF5KGZvcmNlPzogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuZ2xpZGUpIHtcbiAgICAgIGlmICh0eXBlb2YgZm9yY2UgPT09ICdudW1iZXInKSB7XG4gICAgICAgIHRoaXMuZ2xpZGUucGxheShmb3JjZSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmdsaWRlLnBsYXkoKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICAvLyBub2luc3BlY3Rpb24gSlNVbnVzZWRHbG9iYWxTeW1ib2xzXG4gIGRpc2FibGUoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuZ2xpZGUpIHtcbiAgICAgIHRoaXMuZ2xpZGUuZGlzYWJsZSgpO1xuICAgIH1cbiAgfVxuXG4gIGVuYWJsZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5nbGlkZSkge1xuICAgICAgdGhpcy5nbGlkZS5lbmFibGUoKTtcbiAgICB9XG4gIH1cblxuICBpc1R5cGUodHlwZTogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuZ2xpZGUgJiYgdGhpcy5nbGlkZS5pc1R5cGUodHlwZSk7XG4gIH1cblxuICByZWNyZWF0ZShleHRlbnNpb25zPzogb2JqZWN0KTogdm9pZCB7XG4gICAgaWYgKGV4dGVuc2lvbnMgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZXh0ZW5zaW9ucyA9IHt9O1xuICAgIH1cbiAgICBpZiAodGhpcy5nbGlkZSkge1xuICAgICAgdGhpcy5kZXN0cm95KCk7XG4gICAgfVxuICAgIHRoaXMuY3JlYXRlKGV4dGVuc2lvbnMpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGUoZXh0ZW5zaW9ucz86IG9iamVjdCk6IHZvaWQge1xuICAgIGlmIChleHRlbnNpb25zID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGV4dGVuc2lvbnMgPSB7fTtcbiAgICB9XG4gICAgdGhpcy5pbml0R2xpZGVCdWxsZXRzKCk7XG4gICAgdGhpcy5nbGlkZSA9IG5ldyBHbGlkZShcbiAgICAgIHRoaXMuZ2xpZGVFbD8ubmF0aXZlRWxlbWVudCxcbiAgICAgIHRoaXMuZ2V0R2xpZGVJbml0U2V0dGluZ3MoKVxuICAgICk7XG4gICAgdGhpcy5pbml0R2xpZGVFdmVudHMoKTtcbiAgICB0aGlzLm1vdW50KGV4dGVuc2lvbnMpO1xuICAgIHRoaXMuY2hhbmdlRGV0ZWN0b3JSZWYuZGV0ZWN0Q2hhbmdlcygpO1xuICB9XG5cbiAgcHJpdmF0ZSBpbml0R2xpZGVCdWxsZXRzKCk6IHZvaWQge1xuICAgIGNvbnN0IGdsaWRlU2xpZGVzTmF0aXZlRWxlbWVudDogSFRNTEVsZW1lbnQgPVxuICAgICAgdGhpcy5nbGlkZVNsaWRlc0VsPy5uYXRpdmVFbGVtZW50O1xuICAgIGNvbnN0IGNoaWxkcmVuTGVuZ3RoOiBudW1iZXIgPSBnbGlkZVNsaWRlc05hdGl2ZUVsZW1lbnQuY2hpbGRyZW4ubGVuZ3RoO1xuICAgIHRoaXMuZ2xpZGVCdWxsZXRzID0gWy4uLm5ldyBBcnJheShjaGlsZHJlbkxlbmd0aCkua2V5cygpXTtcbiAgICB0aGlzLmNoYW5nZURldGVjdG9yUmVmLmRldGVjdENoYW5nZXMoKTtcbiAgfVxuXG4gIHByaXZhdGUgaW5pdEdsaWRlRXZlbnRzKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5nbGlkZSB8fCAhdGhpcy5saXN0ZW5Ub0V2ZW50cykge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuZ2xpZGUub24oJ21vdW50LmJlZm9yZScsICgpID0+IHRoaXMubW91bnRlZEJlZm9yZS5lbWl0KCkpO1xuICAgIHRoaXMuZ2xpZGUub24oJ21vdW50LmFmdGVyJywgKCkgPT4gdGhpcy5tb3VudGVkQWZ0ZXIuZW1pdCgpKTtcbiAgICB0aGlzLmdsaWRlLm9uKCd1cGRhdGUnLCAoKSA9PiB0aGlzLnVwZGF0ZWQuZW1pdCgpKTtcbiAgICB0aGlzLmdsaWRlLm9uKCdwbGF5JywgKCkgPT4gdGhpcy5wbGF5ZWQuZW1pdCgpKTtcbiAgICB0aGlzLmdsaWRlLm9uKCdwYXVzZScsICgpID0+IHRoaXMucGF1c2VkLmVtaXQoKSk7XG4gICAgdGhpcy5nbGlkZS5vbignYnVpbGQuYmVmb3JlJywgKCkgPT4gdGhpcy5idWlsZGVkQmVmb3JlLmVtaXQoKSk7XG4gICAgdGhpcy5nbGlkZS5vbignYnVpbGQuYWZ0ZXInLCAoKSA9PiB0aGlzLmJ1aWxkZWRBZnRlci5lbWl0KCkpO1xuICAgIHRoaXMuZ2xpZGUub24oJ3J1bi5iZWZvcmUnLCAobW92ZTogUmVjb3JkPHN0cmluZywgdW5rbm93bj4pID0+XG4gICAgICB0aGlzLnJhbkJlZm9yZS5lbWl0KG1vdmUpXG4gICAgKTtcbiAgICB0aGlzLmdsaWRlLm9uKCdydW4nLCAobW92ZTogUmVjb3JkPHN0cmluZywgdW5rbm93bj4pID0+XG4gICAgICB0aGlzLnJhbi5lbWl0KG1vdmUpXG4gICAgKTtcbiAgICB0aGlzLmdsaWRlLm9uKCdydW4uYWZ0ZXInLCAobW92ZTogUmVjb3JkPHN0cmluZywgdW5rbm93bj4pID0+XG4gICAgICB0aGlzLnJhbkFmdGVyLmVtaXQobW92ZSlcbiAgICApO1xuICAgIHRoaXMuZ2xpZGUub24oJ3J1bi5vZmZzZXQnLCAobW92ZTogUmVjb3JkPHN0cmluZywgdW5rbm93bj4pID0+XG4gICAgICB0aGlzLnJhbk9mZnNldC5lbWl0KG1vdmUpXG4gICAgKTtcbiAgICB0aGlzLmdsaWRlLm9uKCdydW4uc3RhcnQnLCAobW92ZTogUmVjb3JkPHN0cmluZywgdW5rbm93bj4pID0+XG4gICAgICB0aGlzLnJ1blN0YXJ0ZWQuZW1pdChtb3ZlKVxuICAgICk7XG4gICAgdGhpcy5nbGlkZS5vbigncnVuLmVuZCcsIChtb3ZlOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikgPT5cbiAgICAgIHRoaXMucnVuRW5kZWQuZW1pdChtb3ZlKVxuICAgICk7XG4gICAgdGhpcy5nbGlkZS5vbignbW92ZScsIChtb3ZlbWVudDogUmVjb3JkPHN0cmluZywgdW5rbm93bj4pID0+XG4gICAgICB0aGlzLm1vdmVkLmVtaXQobW92ZW1lbnQpXG4gICAgKTtcbiAgICB0aGlzLmdsaWRlLm9uKCdtb3ZlLmFmdGVyJywgKG1vdmVtZW50OiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikgPT5cbiAgICAgIHRoaXMubW92ZWRBZnRlci5lbWl0KG1vdmVtZW50KVxuICAgICk7XG4gICAgdGhpcy5nbGlkZS5vbigncmVzaXplJywgKCkgPT4gdGhpcy5yZXNpemVkLmVtaXQoKSk7XG4gICAgdGhpcy5nbGlkZS5vbignc3dpcGUuc3RhcnQnLCAoKSA9PiB0aGlzLnN3aXBlU3RhcnRlZC5lbWl0KCkpO1xuICAgIHRoaXMuZ2xpZGUub24oJ3N3aXBlLm1vdmUnLCAoKSA9PiB0aGlzLnN3aXBlTW92ZWQuZW1pdCgpKTtcbiAgICB0aGlzLmdsaWRlLm9uKCdzd2lwZS5lbmQnLCAoKSA9PiB0aGlzLnN3aXBlRW5kZWQuZW1pdCgpKTtcbiAgICB0aGlzLmdsaWRlLm9uKCd0cmFuc2xhdGUuanVtcCcsIChtb3ZlbWVudDogUmVjb3JkPHN0cmluZywgdW5rbm93bj4pID0+XG4gICAgICB0aGlzLnRyYW5zbGF0ZUp1bXBlZC5lbWl0KG1vdmVtZW50KVxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIGdldEdsaWRlSW5pdFNldHRpbmdzKCk6IFNldHRpbmdzIHtcbiAgICByZXR1cm4ge1xuICAgICAgdHlwZTogdGhpcy50eXBlLFxuICAgICAgc3RhcnRBdDogdGhpcy5zdGFydEF0LFxuICAgICAgcGVyVmlldzogdGhpcy5wZXJWaWV3LFxuICAgICAgZm9jdXNBdDogdGhpcy5mb2N1c0F0LFxuICAgICAgZ2FwOiB0aGlzLmdhcCxcbiAgICAgIGF1dG9wbGF5OiB0aGlzLmF1dG9wbGF5LFxuICAgICAgaG92ZXJwYXVzZTogdGhpcy5ob3ZlcnBhdXNlLFxuICAgICAga2V5Ym9hcmQ6IHRoaXMua2V5Ym9hcmQsXG4gICAgICBib3VuZDogdGhpcy5ib3VuZCxcbiAgICAgIHN3aXBlVGhyZXNob2xkOiB0aGlzLnN3aXBlVGhyZXNob2xkLFxuICAgICAgZHJhZ1RocmVzaG9sZDogdGhpcy5kcmFnVGhyZXNob2xkLFxuICAgICAgcGVyVG91Y2g6IHRoaXMucGVyVG91Y2gsXG4gICAgICB0b3VjaFJhdGlvOiB0aGlzLnRvdWNoUmF0aW8sXG4gICAgICB0b3VjaEFuZ2xlOiB0aGlzLnRvdWNoQW5nbGUsXG4gICAgICBhbmltYXRpb25EdXJhdGlvbjogdGhpcy5hbmltYXRpb25EdXJhdGlvbixcbiAgICAgIHJld2luZDogdGhpcy5yZXdpbmQsXG4gICAgICByZXdpbmREdXJhdGlvbjogdGhpcy5yZXdpbmREdXJhdGlvbixcbiAgICAgIGFuaW1hdGlvblRpbWluZ0Z1bmM6IHRoaXMuYW5pbWF0aW9uVGltaW5nRnVuYyxcbiAgICAgIGRpcmVjdGlvbjogdGhpcy5kaXJlY3Rpb24sXG4gICAgICBwZWVrOiB0aGlzLnBlZWssXG4gICAgICBicmVha3BvaW50czogdGhpcy5icmVha3BvaW50cyxcbiAgICAgIGNsYXNzZXM6IHRoaXMuY2xhc3NlcyxcbiAgICAgIHRocm90dGxlOiB0aGlzLnRocm90dGxlLFxuICAgIH07XG4gIH1cbn1cbiIsIjxkaXYgI2dsaWRlRWwgY2xhc3M9XCJnbGlkZVwiPlxuICA8ZGl2IGNsYXNzPVwiZ2xpZGVfX3RyYWNrXCIgZGF0YS1nbGlkZS1lbD1cInRyYWNrXCI+XG4gICAgPGRpdiAjZ2xpZGVTbGlkZXNFbCBjbGFzcz1cImdsaWRlX19zbGlkZXNcIj5cbiAgICAgIDxuZy1jb250ZW50PjwvbmctY29udGVudD5cbiAgICA8L2Rpdj5cbiAgPC9kaXY+XG4gIDxkaXZcbiAgICBjbGFzcz1cImdsaWRlX19hcnJvd3NcIlxuICAgIGRhdGEtZ2xpZGUtZWw9XCJjb250cm9sc1wiXG4gICAgW3N0eWxlLmRpc3BsYXldPVwic2hvd0Fycm93cyA/ICdibG9jaycgOiAnbm9uZSdcIlxuICA+XG4gICAgPGJ1dHRvblxuICAgICAgY2xhc3M9XCJnbGlkZV9fYXJyb3cgZ2xpZGVfX2Fycm93LS1sZWZ0XCJcbiAgICAgIGRhdGEtZ2xpZGUtZGlyPVwiPFwiXG4gICAgICBbc3R5bGUuZGlzcGxheV09XCJnZXRTdHlsZURpc3BsYXkoIWFycm93TGVmdFRlbXBsYXRlKVwiXG4gICAgPlxuICAgICAge3sgYXJyb3dMZWZ0TGFiZWwgfX1cbiAgICA8L2J1dHRvbj5cbiAgICA8YnV0dG9uXG4gICAgICBjbGFzcz1cImdsaWRlX19hcnJvdyBnbGlkZV9fYXJyb3ctLXJpZ2h0XCJcbiAgICAgIGRhdGEtZ2xpZGUtZGlyPVwiPlwiXG4gICAgICBbc3R5bGUuZGlzcGxheV09XCJnZXRTdHlsZURpc3BsYXkoIWFycm93UmlnaHRUZW1wbGF0ZSlcIlxuICAgID5cbiAgICAgIHt7IGFycm93UmlnaHRMYWJlbCB9fVxuICAgIDwvYnV0dG9uPlxuICAgIDxkaXZcbiAgICAgIGRhdGEtZ2xpZGUtZGlyPVwiPFwiXG4gICAgICBbc3R5bGUuZGlzcGxheV09XCJnZXRTdHlsZURpc3BsYXkoISFhcnJvd0xlZnRUZW1wbGF0ZSlcIlxuICAgID5cbiAgICAgIDxuZy1jb250YWluZXIgKm5nVGVtcGxhdGVPdXRsZXQ9XCJhcnJvd0xlZnRUZW1wbGF0ZVwiPjwvbmctY29udGFpbmVyPlxuICAgIDwvZGl2PlxuICAgIDxkaXZcbiAgICAgIGRhdGEtZ2xpZGUtZGlyPVwiPlwiXG4gICAgICBbc3R5bGUuZGlzcGxheV09XCJnZXRTdHlsZURpc3BsYXkoISFhcnJvd1JpZ2h0VGVtcGxhdGUpXCJcbiAgICA+XG4gICAgICA8bmctY29udGFpbmVyICpuZ1RlbXBsYXRlT3V0bGV0PVwiYXJyb3dSaWdodFRlbXBsYXRlXCI+PC9uZy1jb250YWluZXI+XG4gICAgPC9kaXY+XG4gIDwvZGl2PlxuICA8ZGl2XG4gICAgY2xhc3M9XCJnbGlkZV9fYnVsbGV0c1wiXG4gICAgZGF0YS1nbGlkZS1lbD1cImNvbnRyb2xzW25hdl1cIlxuICAgIFtzdHlsZS5kaXNwbGF5XT1cInNob3dCdWxsZXRzID8gJ2Jsb2NrJyA6ICdub25lJ1wiXG4gID5cbiAgICA8bmctY29udGFpbmVyICpuZ0lmPVwiZ2xpZGVCdWxsZXRzXCI+XG4gICAgICA8YnV0dG9uXG4gICAgICAgICpuZ0Zvcj1cImxldCBnbGlkZUJ1bGxldCBvZiBnbGlkZUJ1bGxldHNcIlxuICAgICAgICBjbGFzcz1cImdsaWRlX19idWxsZXRcIlxuICAgICAgICBbYXR0ci5kYXRhLWdsaWRlLWRpcl09XCInPScgKyBnbGlkZUJ1bGxldFwiXG4gICAgICA+PC9idXR0b24+XG4gICAgPC9uZy1jb250YWluZXI+XG4gIDwvZGl2PlxuPC9kaXY+XG4iXX0=