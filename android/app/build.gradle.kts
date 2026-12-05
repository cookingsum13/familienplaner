plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

// Versionsnummer kommt beim Bau bei GitHub aus der Laufnummer.
val buildNumber = System.getenv("FP_VERSION_CODE")?.toIntOrNull() ?: 1

// Signierschlüssel kommt aus GitHub-Secrets, nie aus dem Repository.
val keystoreFile = System.getenv("FP_KEYSTORE_FILE")?.takeIf { it.isNotBlank() }?.let { file(it) }
val keystorePassword = System.getenv("FP_KEYSTORE_PASSWORD")?.takeIf { it.isNotBlank() }

android {
    namespace = "de.familienplaner.app"
    compileSdk = 35

    defaultConfig {
        applicationId = "de.familienplaner.app"
        minSdk = 21
        targetSdk = 35
        versionCode = buildNumber
        versionName = "1.0.$buildNumber"
        buildConfigField("String", "UPDATE_REPO", "\"cookingsum13/familienplaner\"")
    }

    signingConfigs {
        if (keystoreFile != null && keystorePassword != null) {
            create("release") {
                storeFile = keystoreFile
                storePassword = keystorePassword
                keyAlias = "familienplaner"
                keyPassword = keystorePassword
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            signingConfig = signingConfigs.findByName("release")
        }
    }

    buildFeatures {
        buildConfig = true
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }

    sourceSets["main"].assets.srcDir(layout.buildDirectory.dir("generated/webassets"))
}

// Die Web-Oberfläche (index.html, css, js, img) wird beim Bau in die App gepackt,
// damit der Planer auch ohne Internet startet.
val copyWeb by tasks.registering(Copy::class) {
    from(rootProject.file("..")) {
        include("index.html", "manifest.json", "css/**", "js/**", "img/**")
    }
    into(layout.buildDirectory.dir("generated/webassets/web"))
}
tasks.named("preBuild") { dependsOn(copyWeb) }

dependencies {
    implementation("androidx.webkit:webkit:1.12.1")
}
