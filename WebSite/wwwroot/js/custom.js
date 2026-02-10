$(document).ready(function () {
    $("#Banner").owlCarousel({
        items: 2,
        loop: true,
        dots: false,
        nav: true,
        margin: 0,
        autoplayTimeout: 400000,
        smartSpeed: 1000,
        autoplay: true,
        navText: ['<span class="mdi mdi-chevron-left"></span>', '<span class="mdi mdi-chevron-right"></span>']
    });
});

$(document).ready(function () {

    // Help line numbers move left to right
    var marqueeContainer = document.getElementById("marqueeContainer");
    var marqueeContent = marqueeContainer.innerHTML;
    var cloneContent = marqueeContent + marqueeContent;

    marqueeContainer.innerHTML = cloneContent;

    var positionMarquee1 = 0;
    var speedMarquee1 = 1; // Adjust the speed as needed
    var isPausedMarquee1 = false;

    function scrollMarquee1() {
        if (!isPausedMarquee1) {
            positionMarquee1 += speedMarquee1;
            if (positionMarquee1 > marqueeContainer.scrollWidth / 2) {
                positionMarquee1 = 0;
            }
            marqueeContainer.scrollTo(positionMarquee1, 0);
        }
    }

    setInterval(scrollMarquee1, 30); // Adjust the interval if needed

    marqueeContainer.addEventListener("mouseenter", () => {
        isPausedMarquee1 = true;
    });

    marqueeContainer.addEventListener("mouseleave", () => {
        isPausedMarquee1 = false;
    });

    // Hotlinks move bottom to top
    var hoteLink = document.getElementById("hoteLink");
    var hotlinkContent = hoteLink.innerHTML;
    var hotcloneContent = hotlinkContent + hotlinkContent;

    hoteLink.innerHTML = hotcloneContent;

    var positionMarquee2 = 0;
    var speedMarquee2 = 1; // Adjust the speed as needed
    var isPausedMarquee2 = false;

    function scrollMarquee2() {
        if (!isPausedMarquee2) {
            positionMarquee2 += speedMarquee2;
            if (positionMarquee2 > hoteLink.scrollHeight / 2) {
                positionMarquee2 = 0;
            }
            hoteLink.scrollTop = positionMarquee2;
        }
    }

    setInterval(scrollMarquee2, 50); // Adjust the interval if needed

    hoteLink.addEventListener("mouseenter", () => {
        isPausedMarquee2 = true;
    });

    hoteLink.addEventListener("mouseleave", () => {
        isPausedMarquee2 = false;
    });

    // News Links move bottom to top
    var newsLink = document.getElementById("newsLink");
    var newlinkContent = newsLink.innerHTML;
    var newcloneContent = newlinkContent + newlinkContent;

    newsLink.innerHTML = newcloneContent;

    var positionMarquee3 = 0;
    var speedMarquee3 = 1; // Adjust the speed as needed
    var isPausedMarquee3 = false;

    function scrollMarquee3() {
        if (!isPausedMarquee3) {
            positionMarquee3 += speedMarquee2;
            if (positionMarquee3 > newsLink.scrollHeight / 2) {
                positionMarquee3 = 0;
            }
            newsLink.scrollTop = positionMarquee3;
        }
    }

    setInterval(scrollMarquee3, 30); // Adjust the interval if needed

    newsLink.addEventListener("mouseenter", () => {
        isPausedMarquee3 = true;
    });

    newsLink.addEventListener("mouseleave", () => {
        isPausedMarquee3 = false;
    });



    const nodes = [].slice.call(document.querySelectorAll(".gallery li"), 0);
    const directions = {
        0: "top",
        1: "right",
        2: "bottom",
        3: "left"
    };
    const classNames = ["in", "out"]
        .map((p) => Object.values(directions).map((d) => `${p}-${d}`))
        .reduce((a, b) => a.concat(b));

    const getDirectionKey = (ev, node) => {
        const {
            width,
            height,
            top,
            left
        } = node.getBoundingClientRect();
        const l = ev.pageX - (left + window.pageXOffset);
        const t = ev.pageY - (top + window.pageYOffset);
        const x = l - (width / 2) * (width > height ? height / width : 1);
        const y = t - (height / 2) * (height > width ? width / height : 1);
        return Math.round(Math.atan2(y, x) / 1.57079633 + 5) % 4;
    };

    class Item {
        constructor(element) {
            this.element = element;
            this.element.addEventListener("mouseover", (ev) => this.update(ev, "in"));
            this.element.addEventListener("mouseout", (ev) => this.update(ev, "out"));
        }

        update(ev, prefix) {
            this.element.classList.remove(...classNames);
            this.element.classList.add(
                `${prefix}-${directions[getDirectionKey(ev, this.element)]}`
            );
        }
    }

    nodes.forEach((node) => new Item(node));




    $('#toggelMenu').click(function () {
        $('#leftCol').toggleClass('close');
    })


    /*------------- Increase and Decrease font size-------------------*/
    

    var $affectedElements = $("p, h1, h2, h3, h4, h5, h6,a"); // Can be extended, ex. $("div, p, span.someClass")

    // Storing the original size in a data attribute so size can be reset
    $affectedElements.each(function () {
        var $this = $(this);
        $this.data("orig-size", $this.css("font-size"));
    });
    var clickI = 0;
    var clickD = 0;
    $("#Increasefont").click(function () {
       
        debugger;
        clickI += 1;
        var fsize = clickI;
        if (fsize < 5) {
            changeFontSize(1);
            clickD = -5;
        }
        else {
            changeFontSize(0);
        }
        /*changeFontSize(1);*/
    })

    $("#Decreasefont").click(function () {
        debugger;
        clickD += 1;
        var fsize = clickD;
        if (fsize < 5) {
            changeFontSize(-1);
            clickI = -5;
        }
        else {
            changeFontSize(0);
        }
        /*changeFontSize(-1);*/
    })

    $("#Defaultfont").click(function () {
        clickI = 0;
        clickD = 0;
        $affectedElements.each(function () {
            var $this = $(this);
            $this.css("font-size", $this.data("orig-size"));
        });
    })

    function changeFontSize(direction) {
        debugger;

        $affectedElements.each(function () {
            var $this = $(this);
            $this.css("font-size", parseInt($this.css("font-size")) + direction);
        });
    }
});
