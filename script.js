document.getElementById("downloadBtn").addEventListener("click", async () => {
    const url = document.getElementById("urlInput").value.trim();
    const format = document.getElementById("format").value;
    const status = document.getElementById("status");
    const progressContainer = document.getElementById("progressContainer");
    const progressBar = document.getElementById("progressBar");

    if (!url) {
        status.style.color = "#ff5555";
        status.textContent = "الرجاء إدخال رابط صالح.";
        return;
    }

    status.style.color = "#00ff99";
    status.textContent = "جارٍ تجهيز التحميل...";
    progressContainer.style.display = "block";
    progressBar.style.width = "0%";

    try {
        // API وهمي — استبدله بالسيرفر القانوني
        const response = await fetch("/api/download", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ url, format })
        });

        // محاكاة تقدم التحميل ديناميكياً (للتجربة على الجوال)
        let progress = 0;
        const interval = setInterval(() => {
            if (progress >= 90) {
                clearInterval(interval);
            } else {
                progress += Math.floor(Math.random() * 10) + 5;
                if (progress > 90) progress = 90;
                progressBar.style.width = progress + "%";
            }
        }, 300);

        const data = await response.json();

        if (data.success) {
            progressBar.style.width = "100%";
            status.textContent = "تم التحميل بنجاح ✔️";

            const a = document.createElement("a");
            a.href = data.downloadUrl;
            a.download = "";
            a.click();
        } else {
            status.style.color = "#ff5555";
            status.textContent = "فشل التحميل.";
            progressContainer.style.display = "none";
        }
    } catch (err) {
        status.style.color = "#ff5555";
        status.textContent = "حدث خطأ أثناء الاتصال بالخادم.";
        progressContainer.style.display = "none";
    }
});